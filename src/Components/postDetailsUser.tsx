import React, { useState } from "react";
import { IPostDetailManagement, NotificationType } from "../../type";
import { Button, notification } from "antd";
interface IProps {
  data: IPostDetailManagement;
}

export default function PostDetailsInfor({ data }: IProps) {
  const [buttonPost, setButtonPost] = useState("Book");

  const openNotificationWithIcon = (type: NotificationType, mgs: string) => {
    notification[type]({
      message: mgs,
    });
  };

  const copy = async (text: any) => {
    await navigator.clipboard.writeText(text);
    openNotificationWithIcon("success", "Đã sao chép");
  };

  const handleClickBuy = () => {
    const value = buttonPost === "Book" ? "Booking Successful" : "Book";
    setButtonPost(value);
    openNotificationWithIcon("success", "Booking Successful");
  };

  return (
    <div
      key={data.id}
      className="overflow-hidden w-full flex flex-col items-center rounded-lg shadow-lg border border-border-gray p-6"
    >
      <img
        src={data.imageUrl}
        alt={data.imageUrl}
        className="rounded-full w-2/3 abstract-[1/1] pb-2"
      />
      <div className="flex flex-col items-center">
        <div className="text-xs">Được đăng bởi</div>
        <div className="font-semi text-xl">{data.lastName}</div>
        <div className="w-full flex flex-col items-center gap-2 py-2">
          <Button
            type="default"
            className="w-full"
            onClick={() => copy(data.phoneNumber)}
          >
            {data.phoneNumber}
          </Button>
          <Button
            type="default"
            className="w-full"
            onClick={() => copy(data.email)}
          >
            {data.email}
          </Button>
          <Button type="primary" className="w-full" onClick={handleClickBuy}>
            {buttonPost}
          </Button>
        </div>
      </div>
    </div>
  );
}
