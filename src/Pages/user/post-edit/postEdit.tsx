import { useParams } from "react-router";
import PostForm from "../../../Components/postForm/postForm";
import { useMountEffect } from "../../../common/useMountEffect";
import { getRealEstate } from "../../../server/realEstate";
import { useState } from "react";
import { getPriceByDoc } from "../../../server/price";
import { PostType } from "../../../ultils/values";
import { IPost, IPostEdit, IPrice } from "../../../../type";
import { getPostInformationByDoc } from "../../../server/postInformation";

function PostEdit() {
  const { id } = useParams();
  const [post, setPost] = useState<IPostEdit>();

  useMountEffect(() => {
    getRealEstate(id).then(async (post) => {
      const realEstatePost: IPostEdit = {
        id: post.id,
        activedDate: post.activedDate,
        areaDistrictId: post.areaDistrictId,
        areaProvinceId: post.areaProvinceId,
        areaStreetId: post.areaStreetId,
        areaWardId: post.areaWardId,
        areaDetail: post.areaDetail,
        contactEmail: post.contactEmail,
        contactName: post.contactName,
        contactPhone: post.contactPhone,
        realEstateCategoryId: post.realEstateCategoryId,
        realEstatePostTypeId: post.realEstatePostTypeId,
        realEstateTitle: post.realEstateTitle,
        realEstateDescription: post.realEstateDescription,
        realEstatePrice: "",
        realEstateUnitPrice: 0,
        realEstateArea: post.realEstateArea,
        price: post.price,
        information: post.information,
        images: [],
      };
      await getPriceByDoc(post.price).then((priceDoc) => {
        const priceData = priceDoc.data() as IPrice;
        realEstatePost.realEstateUnitPrice = priceData.realEstateUnitPrice;
        realEstatePost.realEstatePrice =
          post.realEstatePostTypeId === PostType.ForSale
            ? priceData.realEstateValueSalePrice
            : priceData.realEstatePlanRentPrice;
      });
      await getPostInformationByDoc(post.information).then(
        (postInformationDoc) => {
          realEstatePost.images = postInformationDoc.data()?.realEstateImage;
        }
      );
      setPost(realEstatePost);
    });
  });

  return <PostForm postEdit={post} />;
}

export default PostEdit;
