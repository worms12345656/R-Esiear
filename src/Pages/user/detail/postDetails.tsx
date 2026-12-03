import { useState } from "react";
import { IPostDetailManagement } from "../../../../type";
import { List } from "antd";
import PostDetailsInfor from "../../../Components/postDetailsInfor";
import PostDetailsUser from "../../../Components/postDetailsUser";

function PostDetails() {
  const [postData, setPostData] = useState<IPostDetailManagement[]>([]);
  const queryParameters = new URLSearchParams(window.location.search);
  const filterData = () => {
    return postData.filter((post: any) => {
      if (post.id.toString() === queryParameters.get("id")) {
        return post;
      }
    });
  };

  return (
    <>
      <div className="p-4 mx-6">
        <List
          grid={{
            column: 1,
          }}
          className="w-full px-72"
          dataSource={postData}
          renderItem={(item) => (
            <List.Item className="!flex gap-x-6 !items-start">
              <div className="w-3/4">
                <PostDetailsInfor data={item} />
              </div>
              <div className="w-1/4">
                <PostDetailsUser data={item} />
              </div>
            </List.Item>
          )}
        />
      </div>
    </>
  );
}
export default PostDetails;
