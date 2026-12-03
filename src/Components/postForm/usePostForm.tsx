import { Form } from "antd";
import { RcFile } from "antd/es/upload";
import { UploadFile, UploadProps } from "antd/es/upload/interface";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "../../redux/store";
import { useNavigate } from "react-router";
import { db, storage } from "../../firebase/config";
import { addDoc, collection, doc } from "firebase/firestore";
import {
  addPostInformation,
  updatePostInformation,
} from "../../server/postInformation";
import { addPrice, updatePrice } from "../../server/price";
import { addPost, updatePost } from "../../server/post";
import renderFileName from "../../common/renderFileName";
import { getDistrictByCity } from "../../server/district";
import { getWardByDistrict } from "../../server/ward";
import { getStreetByWard } from "../../server/street";
import {
  REAL_ESTATE_CATEGORY_FOR_RENT,
  REAL_ESTATE_CATEGORY_FOR_SALE,
} from "../../ultils/constants";
import { IPostEdit } from "../../../type";
import { useMountEffect } from "../../common/useMountEffect";
import { PostType } from "../../ultils/values";

const usePostForm = ({ postEdit }: { postEdit?: IPostEdit }) => {
  const user = useSelector((state) => state.admin.user);
  const navigate = useNavigate();
  // create an image instance
  const [categoryId, setCategoryId] = useState(REAL_ESTATE_CATEGORY_FOR_SALE);
  const [form] = Form.useForm();
  const [imageNameList, setImageNameList] = useState<
    Array<{ name: string; uid: string; url: string | undefined }>
  >([]);
  const [district, setDistrict] = useState<
    Array<{
      id: string;
      name: string;
    }>
  >([]);
  const [ward, setWard] = useState<
    Array<{
      id: string;
      name: string;
    }>
  >([]);
  const [street, setStreet] = useState<
    Array<{
      id: string;
      name: string;
      latitude: number;
      longtitude: number;
    }>
  >([]);
  const [fileList, setFileList] = useState<UploadFile[]>();

  const onCreate = async (
    values: any,
    imageNameList: Array<{ name: string; uid: string; url: string | undefined }>
  ) => {
    const realEstateImageList: any[] = [];

    for (let i = 0; i < imageNameList.length; i++) {
      await getDownloadURL(ref(storage, imageNameList[i].name)).then((url) => {
        realEstateImageList.push(url);
      });
    }
    const inputValue = {
      ...values,
      realEstateArea: Number(values.realEstateArea),
      postStatus: 1,
      activedDate: new Date(),
      postUser: doc(db, "user", user.id),
    };
    delete inputValue.realEstateUnitPrice;
    delete inputValue.realEstateValuePrice;
    const priceValue = {
      realEstatedeposits: values.realEstatedeposits || "", //Tiền Đặt cọc
      realEstatePlanRentPrice: "",
      realEstateUnitPrice: values.realEstateUnitPrice, //Giá m2
      realEstateValueSalePrice: "",
    };

    const postInformationValue = {
      realEstateImage: realEstateImageList,
    };
    values.realEstatePostTypeId === 1
      ? (priceValue.realEstateValueSalePrice = values.realEstateValuePrice)
      : (priceValue.realEstatePlanRentPrice = values.realEstateValuePrice);
    await addPostInformation(postInformationValue).then((value) => {
      inputValue.information = value;
    });
    await addPrice(priceValue)
      .then((value) => {
        inputValue.price = value;
      })
      .then(() => {
        addPost(inputValue);
        // navigate("/user/post-management");
      });
  };

  const onUpdate = async (
    values: any,
    imageNameList: Array<{ name: string; uid: string; url: string | undefined }>
  ) => {
    const realEstateImageList: any[] = [];

    for (let i = 0; i < imageNameList.length; i++) {
      if (!imageNameList[i].url) {
        await getDownloadURL(ref(storage, imageNameList[i].name)).then(
          (url) => {
            realEstateImageList.push(url);
          }
        );
      } else {
        realEstateImageList.push(imageNameList[i].url);
      }
    }
    const inputValue = {
      ...values,
      realEstateArea: Number(values.realEstateArea),
      postStatus: 1,
      activedDate: postEdit?.activedDate,
      postUser: doc(db, "user", user.id),
      price: postEdit?.price,
      information: postEdit?.information,
    };
    delete inputValue.realEstateUnitPrice;
    delete inputValue.realEstateValuePrice;
    const priceValue = {
      realEstatedeposits: values.realEstatedeposits || "", //Tiền Đặt cọc
      realEstatePlanRentPrice: "",
      realEstateUnitPrice: values.realEstateUnitPrice, //Giá m2
      realEstateValueSalePrice: "",
    };

    const postInformationValue = {
      realEstateImage: realEstateImageList,
    };
    values.realEstatePostTypeId === 1
      ? (priceValue.realEstateValueSalePrice = values.realEstateValuePrice)
      : (priceValue.realEstatePlanRentPrice = values.realEstateValuePrice);
    await updatePostInformation(postEdit?.information, postInformationValue);
    await updatePrice(postEdit?.price, priceValue);
    postEdit?.id &&
      (await updatePost(postEdit?.id, inputValue).then(() => {
        // navigate("/user/post-management");
      }));
  };

  const onFinish = async (
    values: any,
    imageNameList: Array<{ name: string; uid: string; url: string | undefined }>
  ) => {
    if (postEdit) {
      onUpdate(values, imageNameList);
    } else {
      onCreate(values, imageNameList);
    }
  };

  // upload image to server
  const uploadImages = (file: RcFile) => {
    const name = `images/${renderFileName(file.name)}`;
    setImageNameList((prev) => [
      ...prev,
      { name, uid: file.uid, url: undefined },
    ]);
    const imageRef = ref(storage, name);
    uploadBytes(imageRef, file);
    return "https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188";
  };

  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    const newImageNameList: any[] = [];
    for (let file of newFileList) {
      newImageNameList.push(
        imageNameList.find((item) => item.uid === file.uid)
      );
    }
    setImageNameList(newImageNameList);
  };
  const getDistrictValue = (city: number) => {
    const districtList: any[] = [];
    getDistrictByCity(city)
      .then((districts) => {
        districts.forEach((district) => {
          districtList.push({
            ...district.data(),
            id: district.id,
          });
        });
      })
      .then(() => {
        setDistrict(districtList);
      });
  };

  const getWardValue = (district: string) => {
    const wardList: any[] = [];
    getWardByDistrict(district)
      .then((wards) => {
        wards.forEach((ward) => {
          wardList.push({
            ...ward.data(),
            id: ward.id,
          });
        });
      })
      .then(() => {
        setWard(wardList);
      });
  };

  const getStreetValue = (ward: string) => {
    const streetList: any[] = [];
    getStreetByWard(ward)
      .then((streets) => {
        streets.forEach((street) => {
          streetList.push({
            ...street.data(),
            id: street.id,
          });
        });
      })
      .then(() => {
        setStreet(streetList);
      });
  };

  const onReset = () => {
    form.resetFields();
    // addDoc(collection(db, "realEstateContract"), {
    //   bookDate: new Date(),
    //   bookUser: doc(db, "user", "nTEHlMPoGIhbwvoonIwbMHPiANH2"),
    //   postBooked: doc(db, "realEstatePost", "vOUWvAa0PoWaNekYlspH"),
    // });
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  useEffect(() => {
    if (postEdit) {
      form.setFieldValue("realEstatePostTypeId", postEdit.realEstatePostTypeId);
      setCategoryId(
        postEdit.realEstatePostTypeId === PostType.ForSale
          ? REAL_ESTATE_CATEGORY_FOR_SALE
          : REAL_ESTATE_CATEGORY_FOR_RENT
      );
      form.setFieldValue("realEstateCategoryId", postEdit.realEstateCategoryId);
      form.setFieldValue("areaProvinceId", postEdit.areaProvinceId);
      getDistrictValue(postEdit.areaProvinceId);
      form.setFieldValue("areaDistrictId", postEdit.areaDistrictId);
      getWardValue(postEdit.areaDistrictId);
      form.setFieldValue("areaWardId", postEdit.areaWardId);
      getStreetValue(postEdit.areaWardId);
      form.setFieldValue("areaStreetId", postEdit.areaStreetId);
      form.setFieldValue("areaDetail", postEdit.areaDetail);
      form.setFieldValue("realEstateTitle", postEdit.realEstateTitle);
      form.setFieldValue(
        "realEstateDescription",
        postEdit.realEstateDescription
      );
      form.setFieldValue("realEstateArea", postEdit.realEstateArea);
      form.setFieldValue("realEstateValuePrice", postEdit.realEstatePrice);
      form.setFieldValue("realEstateUnitPrice", postEdit.realEstateUnitPrice);
      form.setFieldValue("contactName", postEdit.contactName);
      form.setFieldValue("contactPhone", postEdit.contactPhone);
      form.setFieldValue("contactEmail", postEdit.contactEmail);
      for (let image of postEdit.images) {
        setImageNameList((prev) =>
          prev
            ? [
                ...prev,
                {
                  uid: image,
                  name: image, // name of old image
                  url: image, // URL of the image
                },
              ]
            : [
                {
                  uid: image, // A unique identifier for the file
                  name: image, // name of old image
                  url: image, // URL of the image
                },
              ]
        );
        setFileList((prev) =>
          prev
            ? [
                ...prev,
                {
                  uid: image,
                  name: image, // name of old image
                  url: image, // URL of the image
                  fileName: "abcd.png", //name of new image
                },
              ]
            : [
                {
                  uid: image, // A unique identifier for the file
                  name: image, // name of old image
                  url: image, // URL of the image
                  fileName: "abcd.png", //name of new image
                },
              ]
        );
      }
    }
  }, [postEdit]);

  return {
    imageNameList,
    district,
    ward,
    street,
    categoryId,
    normFile,
    form,
    onReset,
    setCategoryId,
    getDistrictValue,
    getWardValue,
    getStreetValue,
    uploadImages,
    fileList,
    handleChange,
    onFinish,
  } as const;
};

export default usePostForm;
