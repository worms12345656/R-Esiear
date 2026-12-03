import { IPostDetailManagement } from "../../type";
import { Carousel, Form } from "antd";
import { CloudOutlined } from "@ant-design/icons";
import moment from "moment";
import Map from "./map/map";

interface IProps {
  data: IPostDetailManagement;
}
export default function PostDetailsInfor({ data }: IProps) {
  const [form] = Form.useForm();
  return (
    <div key={data.id} className="form-details overflow-hidden rounded-lg">
      <Form className="w-full" form={form} name="control-hooks">
        <Carousel dots={false} autoplay draggable>
          {data.realEstateImage.map((item) => {
            return (
              <div key={item.id}>
                <img
                  src={item.photoLink}
                  alt={item.photoName}
                  className="w-full"
                />
              </div>
            );
          })}
        </Carousel>

        <div>
          <div className="text-[24px] font-bold text-red-800">
            {data.realEstateTitle}
          </div>
          <div className="text-[16px]">{data.realEstateAddress}</div>
        </div>
        <div className="grid grid-cols-3 gap-4 justify-items-center border-y border-border-light-gray my-4 py-4">
          <div>Mức giá</div>
          <div>Diện tích</div>
          <div>Phòng ngủ</div>

          <div>{data.realEstatePlanRentPrice} triệu/tháng</div>
          <div>{data.realEstateLandRealitySquare} m²</div>
          <div>{data.realEstateHouseBedRooms} PN</div>
        </div>
        <Form.Item name="" label="Thông tin mô tả">
          <div className="w-full"> {data.realEstateDescription}</div>
        </Form.Item>
        <Form.Item name="" label="Đặc điểm bất động sản">
          <div className="grid grid-cols-2 border-y border-border-light-gray my-4 py-4">
            <div className="flex gap-x-2 items-center">
              <CloudOutlined />
              <div>Diện tích</div>
              <div>{data.realEstateLandRealitySquare} m²</div>
            </div>
            <div className="flex gap-x-2 items-center">
              <CloudOutlined />
              <div>Mức giá</div>
              <div>{data.realEstatePlanRentPrice} triệu/tháng</div>
            </div>
            <div className="flex gap-x-2 items-center">
              <CloudOutlined />
              <div>Số phòng ngủ</div>
              <div>{data.realEstateHouseBedRooms} phòng</div>
            </div>
          </div>
        </Form.Item>

        <Form.Item name="" label="Thông tin dự án">
          <div>???</div>
        </Form.Item>
        <Form.Item name="" label="Xem trên bản đồ" className="w-full">
          {/* <Map /> */}
        </Form.Item>

        <div className="grid grid-cols-4 gap-4 justify-items-center text-gray-400 border-y border-border-light-gray my-4 py-4">
          <div>Mã tin</div>
          <div>Ngày đăng</div>
          <div>Ngày hết hạn</div>
          <div>Thời gian</div>

          <div>{data.id}</div>

          <div>{moment(data.activedDate?.toJSON()).format("DD/MM/YYYY")}</div>
          <div>{moment(data.activedDate?.toJSON()).format("DD/MM/YYYY")}</div>
          <div>{moment(data.activedDate?.toJSON()).format("DD/MM/YYYY")}</div>
        </div>
      </Form>
    </div>
  );
}
