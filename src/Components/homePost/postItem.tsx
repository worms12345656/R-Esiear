import { Carousel } from "antd";
import { useNavigate } from "react-router";
import { IPostManagement } from "../../../type";

interface IProps {
  data: IPostManagement;
}

function PostItem({ data }: IProps) {
  const navigate = useNavigate();
  const onClick = (id: string) => {
    navigate(`/user/post-edit/${id}`);
  };
  return (
    <div
      key={data.id}
      className="overflow-hidden rounded-md shadow-lg hover:bg-bg-form hover:cursor-pointer"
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
      <div className="flex flex-col w-full">
        <div className="font-semibold	text-xl" onClick={() => onClick(data.id)}>
          {data?.realEstateTitle}
        </div>
        <div className="line-clamp-2">{data?.realEstateAddress}</div>
      </div>
    </div>
  );
}

export default PostItem;
