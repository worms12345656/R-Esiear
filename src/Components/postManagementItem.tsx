import { useNavigate } from "react-router";
import { IPostManagement } from "../../type";
import { Carousel } from "antd";
import { PostStatusValue } from "../ultils/values";
interface IProps {
  data: IPostManagement;
}

function PostManagementItem({ data }: IProps) {
  const navigate = useNavigate();
  const handlerSelectPost = () => {
    navigate(
      `/user/details/search?id=${data.id}&title=${data.realEstateTitle}`
    );
  };
  return (
    <div
      key={data.id}
      className="flex justify-start space-x-6 p-4 mx-4 bg-bg-form-1 shadow-lg rounded-lg border border-border-gray hover:bg-bg-form hover:cursor-pointer"
      onClick={handlerSelectPost}
    >
      <Carousel dots={false} autoplay className="w-[274px] h-[193px]">
        {data.realEstateImage.map((item) => {
          return (
            <div key={item}>
              <img src={item} className="w-[274px] h-[193px]" />
            </div>
          );
        })}
      </Carousel>
      {/* <Carousel dots={false} autoplay>
        {data.realEstateImage?.map((item) => {
          return (
            <div
              className="w-1/5 aspect-[8/3] bg-cover bg-no-repeat rounded-lg"
              style={{
                backgroundImage: `url(${item})`,
              }}
            ></div>
          );
        })}
        {data.realEstateImage &&
          data.realEstateImage.map((item, index) => {
            return (
              <div key={item}>
                <img
                  src={item}
                  alt=""
                  className="w-[200px] h-[260px] rounded-br-3xl"
                />
              </div>
            );
          })}
      </Carousel> */}

      <div className="flex flex-col space-y-8 w-full">
        <div>
          <div className="text-[20px] font-bold text-red-800">
            {data.realEstateTitle}
          </div>
          <div className="text-[16px]">{data.realEstateAddress}</div>
          <div className="text-[16px]">{data.realEstateDescription}</div>
        </div>
        <div className="grid grid-cols-3 gap-4 justify-items-start text-[16px]">
          <div>
            Trạng thái :
            <span
              className={`pl-1 ${
                data.postStatus === 1
                  ? "text-primary-color"
                  : data.postStatus === 2
                  ? "text-red"
                  : "text-green"
              } `}
            >
              {
                PostStatusValue.find((item) => item.value === data.postStatus)
                  ?.text
              }
            </span>
          </div>

          <div>
            Mã tin : <span className="text-">{data.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostManagementItem;
