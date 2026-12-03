import { useState } from "react";
import PostManagementList from "../../../Components/postManagementList";
import {
  REAL_ESTATE_CATEGORY_FOR_RENT,
  REAL_ESTATE_CATEGORY_FOR_SALE,
} from "../../../ultils/constants";
import { useSearchParams } from "react-router-dom";

function PostManagement() {
  const [searchParams] = useSearchParams();
  return (
    <div>
      <div className="p-4 mx-6">
        <div className="pl-4 text-[25px] font-bold">Danh sách tin của bạn</div>
        <PostManagementList searchParams={searchParams} />
      </div>
    </div>
  );
}

export default PostManagement;
