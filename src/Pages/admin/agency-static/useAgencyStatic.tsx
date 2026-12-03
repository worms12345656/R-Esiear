import { Form } from "antd";
import { RcFile } from "antd/es/upload";
import { UploadFile, UploadProps } from "antd/es/upload/interface";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import renderFileName from "../../../common/renderFileName";
import { storage } from "../../../firebase/config";
import { getUser, updateUser } from "../../../server/user";
import { useDispatch, useSelector } from "../../../redux/store";
import { addAdmin } from "../../../redux/adminSlice";
import { IAgencyStatic, IPost } from "../../../../type";
import { useMountEffect } from "../../../common/useMountEffect";
import { getRealEstateForChart } from "../../../server/realEstate";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const useAgencyStatic = () => {
  const [chartData, setChartData] = useState<any[]>([]);
  const [data, setData] = useState<IAgencyStatic[]>([
    { position: "agency", month: "2021", value: 30 },
    { position: "agency", month: "2022", value: 40 },
    { position: "agency", month: "2023", value: 56 },
    { position: "agency", month: "2024", value: 25 },
    { position: "agency", month: "2025", value: 25 },
    { position: "user", month: "2021", value: 26 },
    { position: "user", month: "2022", value: 37 },
    { position: "user", month: "2023", value: 49 },
    { position: "user", month: "2024", value: 13 },
    { position: "user", month: "2025", value: 13 },
  ]);
  const columnConfig = {
    data: data,
    height: 400,
    xField: "month",
    yField: "value",
    seriesField: "position",
    isGroup: true,
    color: ["#1ca9e6", "#f88c24"],
    marginRatio: 0.1,
    label: {
      layout: [
        {
          type: "interval-adjust-position",
        },
        {
          type: "interval-hide-overlap",
        },
        {
          type: "adjust-color",
        },
      ],
    },
  };
  const lineConfig = {
    data: chartData,
    // [
    //   { position: "Success", month: "1", value: 3 },
    //   { position: "Success", month: "2", value: 4 },
    //   { position: "Success", month: "3", value: 16 },
    //   { position: "Success", month: "4", value: 6 },
    //   { position: "Success", month: "5", value: 7 },
    //   { position: "OnNegotiation", month: "1", value: 6 },
    //   { position: "OnNegotiation", month: "2", value: 3 },
    //   { position: "OnNegotiation", month: "3", value: 5 },
    //   { position: "OnNegotiation", month: "4", value: 1 },
    //   { position: "OnNegotiation", month: "5", value: 6 },
    //   { position: "Available", month: "1", value: 4 },
    //   { position: "Available", month: "2", value: 2 },
    //   { position: "Available", month: "3", value: 1 },
    //   { position: "Available", month: "4", value: 1 },
    //   { position: "Available", month: "5", value: 2 },
    // ],
    height: 400,
    xField: "month",
    yField: "value",

    seriesField: "position",
    // isGroup: true,
    color: ["#65B741", "#EF4040", "#525CEB"],
    // opacity: 0.3,
    marginRatio: 0.1,
    // label: {
    //   layout: [
    //     {
    //       type: "interval-adjust-position",
    //     },
    //     {
    //       type: "interval-hide-overlap",
    //     },
    //     {
    //       type: "adjust-color",
    //     },
    //   ],
    // },
  };
  const getChartData = (posts: IPost[]) => {
    const data: any[] = [];
    const now = new Date().getMonth();
    for (let i = 4; i >= 0; i--) {
      const now = new Date();
      const checkMonth = new Date(now.setMonth(now.getMonth() - i)).getMonth();
      for (let postStatus = 1; postStatus <= 3; postStatus++) {
        const totalAvailablePost = posts.reduce((total, item) => {
          if (
            item.postStatus === postStatus &&
            new Date(item.activedDate.seconds * 1000).getMonth() === checkMonth
          ) {
            return (total += 1);
          } else return total;
        }, 0);
        data.push({
          position:
            postStatus === 1
              ? "Available"
              : postStatus === 2
              ? "OnNegotiation"
              : "Success",
          month: `${monthNames[checkMonth]}`,
          value: totalAvailablePost,
        });
      }
    }
    setChartData(data);
  };

  useMountEffect(() => {
    const postList: IPost[] = [];
    getRealEstateForChart()
      .then((posts) => {
        posts.forEach((post) => {
          postList.push(post.data() as IPost);
        });
      })
      .then(() => {
        getChartData(postList);
      });
  });

  return {
    lineConfig,
    columnConfig,
  } as const;
};

export default useAgencyStatic;
