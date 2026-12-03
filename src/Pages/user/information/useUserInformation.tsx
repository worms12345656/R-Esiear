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
import { useNavigate, useParams } from "react-router";
import renderFileName from "../../../common/renderFileName";
import { storage } from "../../../firebase/config";
import { getUser, updateUser } from "../../../server/user";
import { useDispatch, useSelector } from "../../../redux/store";
import { addAdmin } from "../../../redux/adminSlice";

const useUserInformation = () => {
  const [isLoading, setIsLoading] = useState(true);
  const user = useSelector((state) => state.admin.user);
  const dispatch = useDispatch();
  const setUser = (user: any) => dispatch(addAdmin(user));

  // create an image instance
  const image = useRef<UploadFile>({
    uid: "-1", // A unique identifier for the file
    name: "", // name of old image
    status: "done", // 'done' to indicate the file is uploaded
    url: "", // URL of the image
    fileName: "", //name of new image
  });

  const [fileList, setFileList] = useState<UploadFile[]>();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    // if upload new image
    if (image.current.fileName !== image.current.name) {
      if (image.current.url?.includes("firebasestorage"))
        deleteObject(ref(storage, image.current.name)).catch((e) => {
          console.log(e);
        });
      user.id &&
        getDownloadURL(ref(storage, image.current?.fileName))
          .then((url) => {
            updateUser(user.id, {
              ...values,
              imageUrl: url,
              imageName: image.current.fileName,
              roleId: values.roleId,
            });
          })
          .then(() => {
            getUser(user.id).then((user) => setUser(user));
            navigate("/");
          })
          .catch((error) => {
            return console.log(error);
          });
    } else {
      user &&
        user.id &&
        updateUser(user.id, {
          ...values,
          imageUrl: image.current.url,
          imageName: image.current.fileName,
          roleId: values.roleId,
        }).then(() => {
          getUser(user.id).then((user) => setUser(user));
          navigate("/");
        });
    }
    // navigate(0);
  };

  // upload image to server
  const uploadImages = (file: RcFile) => {
    image.current.fileName = `images/${renderFileName(file.name)}`;
    const imageRef = ref(storage, image.current.fileName);
    uploadBytes(imageRef, file);
    return "https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188";
  };

  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) =>
    setFileList(newFileList);

  const onReset = () => {
    form.resetFields([
      "firstName",
      "lastName",
      "phoneNumber",
      "address",
      "dateOfBirth",
    ]);
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const setDataToForm = () => {
    user &&
      getUser(user.id)
        .then((value) => {
          if (!value.email) {
            form.setFieldValue("email", user.email);
            form.setFieldValue("roleId", "03");
            form.setFieldValue("walletAddress", "");
            setFileList([
              {
                ...image.current,
                url: user.imageUrl,
                name: user.imageName,
              },
            ]);
            image.current.url = user.imageUrl;
            image.current.name = user.imageName;
            image.current.fileName = user.imageName;
          } else {
            // set data into form
            form.setFieldValue("address", value.address);
            form.setFieldValue("dateOfBirth", value.dateOfBirth);
            form.setFieldValue("email", value.email);
            form.setFieldValue("firstName", value.firstName);
            form.setFieldValue("lastName", value.lastName);
            form.setFieldValue("phoneNumber", value.phoneNumber);
            form.setFieldValue("walletAddress", value.walletAddress);
            form.setFieldValue("roleId", value.roleId);
            setFileList([]);
            value.imageUrl &&
              setFileList([
                {
                  ...image.current,
                  url: value.imageUrl,
                  name: value.imageName || "",
                },
              ]);

            // set image properties
            image.current.url = value.imageUrl;
            image.current.name = value.imageName || "";
            image.current.fileName = value.imageName;
          }
        })
        .then(() => {
          setIsLoading(false);
        });
  };

  useEffect(() => {
    setDataToForm();
  }, [user]);

  return {
    isLoading,
    form,
    onFinish,
    uploadImages,
    fileList,
    handleChange,
    onReset,
    normFile,
  } as const;
};

export default useUserInformation;
