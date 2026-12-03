import { List } from "antd";
import PostItem from "./postItem";
import { useState } from "react";
import { IPostManagement } from "../../../type";
import { useSelector } from "../../redux/store";
import { useNavigate } from "react-router";
import { useMountEffect } from "../../common/useMountEffect";
import { getLastestRealEstate } from "../../server/realEstate";
import { QueryDocumentSnapshot } from "firebase/firestore";
import { getPostInformationByDoc } from "../../server/postInformation";
import { CityValue } from "../../ultils/values";
import { getDistrictById } from "../../server/district";
import { getWardById } from "../../server/ward";
import { getStreetById } from "../../server/street";

export const usePostList = () => {
  const [lastestPost, setLastestPost] = useState<IPostManagement[]>([]);
  const navigate = useNavigate();

  const convertPostData = async (postRef: QueryDocumentSnapshot) => {
    const data = postRef.data();
    const realEstatePost: IPostManagement = {
      id: postRef.id,
      realEstateTitle: data.realEstateTitle,
      realEstateDescription: data.realEstateDescription,
      postStatus: data.postStatus,
      realEstateAddress: "",
      realEstateImage: [],
    };
    const city = CityValue.find(
      (item) => item.value === data.areaProvinceId
    )?.text;
    const district = await getDistrictById(data.areaDistrictId);
    const ward = await getWardById(data.areaWardId);
    const street = await getStreetById(data.areaStreetId);
    realEstatePost.realEstateAddress = `Đường ${street} Phường ${ward}  ${district} ${city}`;
    await getPostInformationByDoc(data.information).then(
      (postInformationDoc) => {
        realEstatePost.realEstateImage =
          postInformationDoc.data()?.realEstateImage;
      }
    );
    setLastestPost((prev) => [...prev, realEstatePost]);
  };

  useMountEffect(() => {
    getLastestRealEstate().then((realEstates) => {
      realEstates.forEach(async (realEstate) => {
        convertPostData(realEstate);
      });
    });
  });
  return {
    lastestPost,
  } as const;
};
