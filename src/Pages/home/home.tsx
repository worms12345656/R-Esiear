import { Input } from "antd";
import loginPicture from "../../assets/loginPicture.jpg";
import PostList from "../../Components/homePost/postList";
import { useState } from "react";
import { SearchOutlined } from "@ant-design/icons";
import { useSelector } from "../../redux/store";
import { useNavigate } from "react-router";
import { useMountEffect } from "../../common/useMountEffect";
import { getLastestRealEstate } from "../../server/realEstate";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full bg-bg-home">
      <div className="w-full px-[20px] sm:px-0">
        <div
          className="w-full sm:h-[325px] bg-cover flex items-end"
          style={{
            backgroundImage: `url('${loginPicture}')`,
          }}
        >
          {/* {user && user.walletAddress ? (
            <div>
              <p style={{ color: "white" }}>
                Where do you want to buy your real estate?
              </p>

              <Input
                size="large"
                placeholder="Search any location..."
                suffix={<SearchOutlined />}
                className="h-14 w-full rounded-[99px] "
                onChange={(e) => setValueFilter(e.target.value)}
              />
            </div>
          ) : (
            <div className="max-w-[673px] flex flex-col justify-center items-center  rounded-tr-[24px] sm:h-[336px] sm:bg-bg-form-1 sm:px-[48px] ">
              <div className="text-[34px] font-bold">
                Explore with R-ESIEAR!
              </div>
              <div className="text-base text-[#71717A] font-medium">
                R-ESIEAR !
              </div>
              <button className="w-full h-[48px] relative items-center justify-center rounded-3xl bg-[#00A868] text-white text-base font-semibold px-[32px] mt-[25px] hidden sm:flex">
                <p className="absolute">Connect wallet to start explore</p>
              </button>
            </div>
          )} */}
        </div>
      </div>
      <div className="max-w-[870px] ml-auto mr-auto mb-10">
        <div className=" text-base font-semibold mt-[25px]">
          Bài Đăng Mới Nhất
        </div>
        <div>
          <PostList />
        </div>
        <button
          className="w-full flex justify-center text-sm font-semibold text-[#00A868] cursor-pointer "
          onClick={() => navigate(`/post?postType=1`)}
        >
          View more
        </button>
      </div>
    </div>
  );
}

export default Home;
