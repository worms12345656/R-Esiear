import { Card, Table } from "antd";
import React, { useState } from "react";
import Award from "../../../Components/common/award";
import { useMountEffect } from "../../../common/useMountEffect";
import { getLatestSuccessPost } from "../../../server/contract";
import { getDataPost, getPost } from "../../../server/post";
import { IContract, IUser } from "../../../../type";
import { getUser, getUserByDoc } from "../../../server/user";
import PrizeCard from "./prizeCard";

type User = {
  id: string;
  user: IUser;
  successPost: number;
};

function PrizeForAgency() {
  const [listUser, setListUser] = useState<User[]>();
  const dataSource = [
    {
      key: "1",
      name: "Mike",
      age: 32,
      address: "10 Downing Street",
    },
    {
      key: "2",
      name: "John",
      age: 42,
      address: "10 Downing Street",
    },
  ];

  const columns = [
    {
      dataIndex: "name",
      key: "name",
    },
    {
      dataIndex: "age",
      key: "age",
    },
    {
      dataIndex: "address",
      key: "address",
    },
  ];
  const getUserData = (posts: IContract[]) => {
    console.log(posts);
    const listUser: User[] = [];
    for (let i = 0; i < posts.length; i++) {
      getUserByDoc(posts[i].postBooked.postUser).then((user) => {
        const userIndex = listUser.findIndex((item) => item.id === user.id);
        if (userIndex < 0) {
          listUser.push({
            id: user.id,
            user,
            successPost: 1,
          });
        } else {
          listUser[userIndex].successPost += 1;
        }
        setListUser(listUser.sort((a, b) => b.successPost - a.successPost));
      });
    }
  };

  console.log(listUser);

  useMountEffect(() => {
    const postList: IContract[] = [];
    getLatestSuccessPost().then((posts) => {
      posts.forEach(async (post) => {
        const data = {
          ...(post.data() as IContract),
          postBooked: await getDataPost(post.data().postBooked),
        };
        postList.push(data as IContract);
        getUserData(postList);
      });
    });
  });

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold pb-8"> Top Agency Last Month</h1>
      {listUser && (
        <>
          <section className="grid grid-cols-3 w-3/4 mb-10">
            {listUser[1].user && (
              <PrizeCard
                index={1}
                successPost={listUser[1].successPost}
                user={listUser[1].user}
                key={listUser[1].id}
              />
            )}
            {listUser[0].user && (
              <PrizeCard
                index={0}
                successPost={listUser[0].successPost}
                user={listUser[0].user}
                key={listUser[0].id}
              />
            )}
            {listUser[2].user && (
              <PrizeCard
                index={2}
                successPost={listUser[2].successPost}
                user={listUser[2].user}
                key={listUser[2].id}
              />
            )}
          </section>
          {listUser[3].user && (
            <PrizeCard
              index={3}
              successPost={listUser[3].successPost}
              user={listUser[3].user}
              key={listUser[3].id}
            />
          )}
          {listUser[4] && listUser[4].user && (
            <PrizeCard
              index={4}
              successPost={listUser[4].successPost}
              user={listUser[4].user}
              key={listUser[4].id}
            />
          )}
        </>
      )}
    </div>
  );
}
export default PrizeForAgency;
