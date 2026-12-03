import React, { useEffect, useLayoutEffect, useState } from "react";
import { IPostDetailManagement, IPostShow, IPrice } from "../../../type";
import { Input, List, Select } from "antd";
import { LIMIT_DISPLAY_ITEM_PER_PAGE } from "../../ultils/constants";
import PostCompItem from "./postCompItem";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMountEffect } from "../../common/useMountEffect";
import {
  getAllAvailableRealEstate,
  getRealEstate,
} from "../../server/realEstate";
import {
  DocumentData,
  DocumentReference,
  QuerySnapshot,
  getDoc,
} from "firebase/firestore";
import { CityValue, PostType, PostTypeValue } from "../../ultils/values";
import { getPriceByDoc } from "../../server/price";
import { getPostInformationByDoc } from "../../server/postInformation";

const usePostCompList = ({
  categoryId,
  searchParams,
}: {
  categoryId: Array<any>;
  searchParams: URLSearchParams;
}) => {
  const navigate = useNavigate();
  const [category, setCategory] = useState();
  const [searchList, setSearchList] = useState<IPostShow[]>([]);
  const [postData, setPostData] = useState<IPostShow[] | []>([]);
  const params = {
    postType: Number(searchParams.get("postType")) || 1,
    categoryType: Number(searchParams.get("categoryType")) || undefined,
    city: Number(searchParams.get("city")) || undefined,
    searchWord: searchParams.get("searchWord") || "",
  };

  const onSelect = (param: string, value: string | number) => {
    navigate(
      `/post?${new URLSearchParams({
        ...params,
        [param]: value,
      } as any)}`
    );
  };

  const onClear = (param: string) => {
    navigate(
      `/post?${new URLSearchParams({
        ...params,
        [param]: undefined,
      } as any)}`
    );
  };

  const onChangePage = (page: number) => {
    navigate(`/post?${new URLSearchParams({ page, ...params } as any)}`);
  };

  useLayoutEffect(() => {
    getAllAvailableRealEstate({
      categoryType: Number(searchParams.get("categoryType")),
      postType: Number(searchParams.get("postType")),
      searchWord: searchParams.get("searchWord"),
      city: Number(searchParams.get("city")),
    }).then((realEstates) => {
      setSearchList([]);
      realEstates.forEach(async (realEstate) => {
        const data = realEstate.data();
        const realEstatePost: IPostShow = {
          id: realEstate.id,
          realEstateTitle: data.realEstateTitle,
          realEstateDescription: data.realEstateDescription,
          realEstatePrice: "",
          realEstateUnitPrice: 0,
          realEstateArea: data.realEstateArea,
          realEstateImage: [],
        };
        await getPriceByDoc(data.price).then((priceDoc) => {
          const priceData = priceDoc.data() as IPrice;
          realEstatePost.realEstateUnitPrice = priceData.realEstateUnitPrice;
          realEstatePost.realEstatePrice =
            data.realEstatePostTypeId === PostType.ForSale
              ? priceData.realEstateValueSalePrice
              : priceData.realEstatePlanRentPrice;
        });
        data.information &&
          (await getPostInformationByDoc(data.information).then(
            (postInformationDoc) => {
              realEstatePost.realEstateImage =
                postInformationDoc.data()?.realEstateImage;
            }
          ));
        if (realEstatePost.realEstateDescription.includes(params.searchWord)) {
          setSearchList((prev) => [...prev, realEstatePost]);
        }
      });
    });
  }, [params.postType, params.categoryType, params.searchWord, params.city]);

  useLayoutEffect(() => {
    setPostData(
      searchList.filter((value, index) => {
        const json = JSON.stringify(value);
        return (
          index ===
          searchList.findIndex((obj) => {
            return JSON.stringify(obj) === json;
          })
        );
      })
    );
  }, [searchList]);

  return {
    onSelect,
    params,
    postData,
    onChangePage,
    onClear,
  } as const;
};

export default usePostCompList;
