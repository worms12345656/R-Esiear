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
import { usePostList } from "./usePostList";

function PostList() {
  const { lastestPost } = usePostList();

  return (
    <>
      <List
        className="w-full"
        grid={{
          gutter: 16,
          column: 3,
          xs: 1,
          sm: 3,
          md: 3,
          lg: 3,
          xl: 3,
        }}
        dataSource={lastestPost}
        renderItem={(item) => (
          <List.Item>
            <PostItem data={item} />
          </List.Item>
        )}
      />
    </>
  );
}

export default PostList;
