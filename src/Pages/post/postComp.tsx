import React, { useEffect, useState } from "react";
import {
  REAL_ESTATE_CATEGORY_FOR_RENT,
  REAL_ESTATE_CATEGORY_FOR_SALE,
} from "../../ultils/constants";
import PostCompList from "../../Components/postCompList/postCompList";
import { useSearchParams } from "react-router-dom";

export default function PostComp() {
  const [searchParams] = useSearchParams();
  const categoryId =
    searchParams.get("postType") === "2"
      ? REAL_ESTATE_CATEGORY_FOR_RENT
      : REAL_ESTATE_CATEGORY_FOR_SALE;

  return (
    <div>
      <div className="p-4 mx-6">
        <div className="pt-4 text-[30px] font-bold text-center">
          Tất cả bài đăng
        </div>
        <PostCompList categoryId={categoryId} searchParams={searchParams} />
      </div>
    </div>
  );
}
