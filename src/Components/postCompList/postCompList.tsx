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
import usePostCompList from "./usePostCompList";

interface categoryType {
  id: number;
  name: string;
}

const { Search } = Input;

function PostCompList({
  categoryId,
  searchParams,
}: {
  categoryId: Array<categoryType>;
  searchParams: URLSearchParams;
}) {
  const { onChangePage, onSelect, params, postData, onClear } = usePostCompList(
    {
      categoryId,
      searchParams,
    }
  );
  return (
    <>
      <div className="post-comp border-spacing-1 mb-5 flex flex-wrap items-center gap-x-4 py-4 px-60">
        <Select
          placeholder="Loại Bất động sản"
          onSelect={(e) => {
            onSelect("postType", e);
          }}
          className="flex-initial w-48 h-10"
          value={params.postType}
          allowClear
          onClear={() => onClear("postType")}
        >
          {PostTypeValue.map((item) => {
            return (
              <Select.Option
                value={item.value}
                key={`RealEstateCategory_${item.value}`}
              >
                {item.text}
              </Select.Option>
            );
          })}
        </Select>
        <Select
          placeholder="Thể loại bất động sản"
          onSelect={(e) => {
            if (e) {
              onSelect("categoryType", e);
            }
          }}
          className="flex-initial w-48 h-10"
          value={params.categoryType || undefined}
          allowClear
          onClear={() => onClear("categoryType")}
        >
          {categoryId.map((item) => {
            return (
              <Select.Option value={Number(item.id)} key={item.id}>
                {item.name}
              </Select.Option>
            );
          })}
        </Select>
        <Select
          placeholder="Khu vực"
          className="flex-initial w-48 h-10"
          onSelect={(e) => {
            if (e) {
              onSelect("city", e);
            }
          }}
          allowClear
          onClear={() => onClear("city")}
        >
          {CityValue.map((item) => (
            <Select.Option value={item.value} key={item.value}>
              {item.text}
            </Select.Option>
          ))}
        </Select>
        <Search
          placeholder="Tìm kiếm..."
          allowClear
          enterButton
          size="large"
          defaultValue={params.searchWord || ""}
          onSearch={(e) => {
            onSelect("searchWord", e);
          }}
          className="flex-1"
        />
      </div>
      <div>
        <List
          grid={{
            gutter: 16,
            column: 3,
            xs: 1,
            sm: 3,
            md: 3,
            lg: 3,
            xl: 3,
          }}
          className="w-full px-40"
          dataSource={postData}
          renderItem={(item) => (
            <List.Item>
              <PostCompItem data={item} />
            </List.Item>
          )}
          pagination={{
            current: Number(searchParams.get("page") || 1),
            total: postData.length,
            pageSize: LIMIT_DISPLAY_ITEM_PER_PAGE,
            position: "bottom",
            onChange: (page: number) => onChangePage(page),
          }}
        />
      </div>
    </>
  );
}
export default PostCompList;
