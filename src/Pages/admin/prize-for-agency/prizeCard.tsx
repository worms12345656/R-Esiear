import { Card, Table } from "antd";
import React, { useState } from "react";
import Award from "../../../Components/common/award";
import { useMountEffect } from "../../../common/useMountEffect";
import { getLatestSuccessPost } from "../../../server/contract";
import { getDataPost, getPost } from "../../../server/post";
import { IContract, IUser } from "../../../../type";
import { getUser, getUserByDoc } from "../../../server/user";

function PrizeCard({
  user,
  index,
  successPost,
}: {
  user: IUser;
  index: number;
  successPost: number;
}) {
  //   const;
  return (
    <>
      {index === 1 && (
        <div className="flex justify-center flex-col items-center border-none bg-silver rounded-t-3xl sm:m-5 overflow-hidden lg:m-10">
          <span className="bg-number2 bg-no-repeat bg-[length:50px_50px] pb-[50px] pr-[50px]"></span>
          <img
            className="rounded-full my-10"
            style={{ width: "150px", height: "150px" }}
            src={user.imageUrl}
          />
          <p>{user.firstName + user.lastName}</p>
          <p className="text-center">ĐÃ HOÀN THÀNH : {successPost}</p>
          <Award className="translate-y-[30px] " />
          <div className="w-[300px] h-[300px] bg-white origin-center rotate-45 translate-y-[157px]"></div>
        </div>
      )}
      {index === 0 && (
        <div className="flex justify-center flex-col items-center border-none bg-gold rounded-t-3xl overflow-hidden pt-4">
          <span className="bg-trophy bg-no-repeat bg-[length:50px_50px] pb-[50px] pr-[50px]"></span>
          <img
            className="rounded-full my-10"
            style={{ width: "200px", height: "200px" }}
            src={user.imageUrl}
          />
          <p className="text-center font-bold text-3xl mb-8 ">
            {user.firstName + user.lastName}
          </p>
          <p className="text-3xl text-center">ĐÃ HOÀN THÀNH : {successPost}</p>
          <Award className="translate-y-[30px] " />
          <div className="w-[300px] h-[300px] bg-white origin-center rotate-45 translate-y-[157px]"></div>
        </div>
      )}
      {index === 2 && (
        <div className="flex justify-center flex-col items-center border-none bg-bronze rounded-t-3xl sm:m-5 overflow-hidden lg:m-10">
          <span className="bg-number3 bg-no-repeat bg-[length:50px_50px] pb-[50px] pr-[50px]"></span>
          <img
            className="rounded-full my-10"
            style={{ width: "100px", height: "100px" }}
            src={user.imageUrl}
          />
          <p> {user.firstName + user.lastName}</p>
          <p className="text-center">ĐÃ HOÀN THÀNH : {successPost}</p>
          <Award className="translate-y-[30px]" />
          <div className="w-[300px] h-[300px] bg-white origin-center rotate-45 translate-y-[157px]"></div>
        </div>
      )}
      {index === 3 && (
        <div className="flex flex-row items-center w-3/4 rounded-3xl bg-blue-white text-white mb-4">
          <div className="w-[10%] p-3">4</div>
          <div className="w-[15%]">
            <img
              className="rounded-full my-10"
              style={{ width: "50px", height: "50px" }}
              src={user.imageUrl}
            />
          </div>
          <div className="w-[25%]">
            <p> {user.firstName + user.lastName}</p>
          </div>
          <p className="w-[40%] ">ĐÃ HOÀN THÀNH : {successPost}</p>
          <Award className="w-[10%] -translate-y-[10px]" />
        </div>
      )}
      {index === 4 && (
        <div className="flex flex-row items-center w-3/4 rounded-3xl bg-red text-white">
          <div className="w-[10%] p-3">5</div>
          <div className="w-[15%]">
            <img
              className="rounded-full my-10"
              style={{ width: "50px", height: "50px" }}
              src={user.imageUrl}
            />
          </div>
          <div className="w-[25%]">
            <p> {user.firstName + user.lastName}</p>
          </div>
          <p className="w-[40%]">ĐÃ HOÀN THÀNH : {successPost}</p>
          <Award className="w-[10%] -translate-y-[10px]" />
        </div>
      )}
    </>
  );
}
export default PrizeCard;
