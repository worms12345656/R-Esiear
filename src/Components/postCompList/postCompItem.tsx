import React from "react";

import { Carousel } from "antd";
import { useNavigate } from "react-router";
import { CloudOutlined } from "@ant-design/icons";
import { IPostShow } from "../../../type";

// interface IProps {
//   data: IPostList;
// }
export default function PostCompItem({ data }: { data: IPostShow }) {
  const navigate = useNavigate();
  const handlerSelectPost = () => {
    navigate(
      `/user/details/search?id=${data.id}&title=${data.realEstateTitle}`
    );
  };
  return (
    <div
      key={data.id}
      className="overflow-hidden rounded-md shadow-lg hover:bg-bg-form hover:cursor-pointer"
      onClick={handlerSelectPost}
    >
      <Carousel dots={true} draggable>
        {data.realEstateImage &&
          data.realEstateImage.map((item, index) => {
            return (
              <div key={item}>
                <img
                  src={item}
                  alt=""
                  className="w-[490px] h-[260px] rounded-br-3xl"
                />
              </div>
            );
          })}
      </Carousel>
      <div className="p-4">
        <div className="text-[21px] font-bold font-rufinaBold line-clamp-1 break-words">
          {data.realEstateTitle}
        </div>
        <div className="line-clamp-1">{data.realEstateDescription}</div>
        <div className="grid grid-cols-2 pt-1">
          {/* <div className="flex gap-x-2 items-center">
            <CloudOutlined />
            <div>{data.realEstateHouseLivingRoom}</div>
            <div>phòng khách</div>
          </div>
          <div className="flex gap-x-2 items-center">
            <CloudOutlined />
            <div>{data.realEstateHouseBedRooms}</div>
            <div>phòng ngủ</div>
          </div> */}
          <div className="flex gap-x-2 items-center">
            <CloudOutlined />
            <div>{data.realEstateArea}</div>
            <div>m²</div>
          </div>
          <div className="flex gap-x-2 items-center">
            <CloudOutlined />
            <div>{data.realEstatePrice}</div>
            <div>
              {data.realEstateUnitPrice === 1
                ? "VND"
                : data.realEstateUnitPrice === 2
                ? "Giá/m²"
                : "Thỏa Thuận"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
