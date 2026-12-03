import { Radio } from "antd";
import { useState } from "react";
import { Button, Form, Input, Select, Upload } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import TextArea from "antd/es/input/TextArea";
import usePostForm from "./usePostForm";
import { CityValue, PostType, PostTypeValue } from "../../ultils/values";
import {
  PRICE_UNIT,
  REAL_ESTATE_CATEGORY_FOR_RENT,
  REAL_ESTATE_CATEGORY_FOR_SALE,
} from "../../ultils/constants";
import Map from "../map/map";
import { IPostEdit } from "../../../type";

function PostForm({ postEdit }: { postEdit?: IPostEdit }) {
  const { Option } = Select;

  const {
    onFinish,
    imageNameList,
    fileList,
    categoryId,
    setCategoryId,
    form,
    normFile,
    onReset,
    getDistrictValue,
    district,
    getStreetValue,
    getWardValue,
    street,
    ward,
    uploadImages,
    handleChange,
  } = usePostForm({ postEdit });
  const [currentStreet, setCurrentStreet] = useState({
    latitude: 1,
    longtitude: 1,
  });
  const handleSelectStreet = (e: any) => {
    if (street) {
      const currentSelectStreet = street.find((item) => item.id === e) || {
        latitude: 1,
        longtitude: 1,
      };
      setCurrentStreet({
        latitude: currentSelectStreet.latitude,
        longtitude: currentSelectStreet.longtitude,
      });
    }
  };
  return (
    <div className="flex flex-col items-center w-full h-full p-8 bg-bg-form">
      <Form
        className="w-full"
        form={form}
        name="control-hooks"
        onFinish={(e) => onFinish(e, imageNameList)}
      >
        <Form.Item name="realEstatePostTypeId" initialValue={1}>
          <Radio.Group
            className="text-center w-full "
            size="large"
            buttonStyle="solid"
            onChange={(event) => {
              setCategoryId(
                event.target.value === PostType.ForSale
                  ? REAL_ESTATE_CATEGORY_FOR_SALE
                  : REAL_ESTATE_CATEGORY_FOR_RENT
              );
            }}
          >
            {PostTypeValue.map((item) => {
              return (
                <Radio.Button value={item.value} key={item.value}>
                  {item.text}
                </Radio.Button>
              );
            })}
          </Radio.Group>
        </Form.Item>
        <div className="flex justify-center items-center w-full">
          <div className="w-full">
            <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg">
              <div className="text-[19px] pb-2 font-bold">Thông tin cơ bản</div>
              <Form.Item
                name="realEstateCategoryId"
                label="Thể loại bất động sản"
                rules={[{ required: true }]}
              >
                <Select placeholder="VD: Nhà riêng" allowClear>
                  {categoryId.map((item) => {
                    return (
                      <Select.Option value={item.id} key={item.id}>
                        {item.name}
                      </Select.Option>
                    );
                  })}
                </Select>
              </Form.Item>
              <Form.Item
                name="areaProvinceId"
                label="Tỉnh, thành phố"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Select a option and change input text above"
                  onChange={(e) => {
                    getDistrictValue(e);
                    form.resetFields([
                      "areaDistrictId",
                      "areaWardId",
                      "areaStreetId",
                    ]);
                  }}
                  allowClear
                >
                  {CityValue.map((city) => (
                    <Option key={`city${city.value}`} value={city.value}>
                      {city.text}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                name="areaDistrictId"
                label="Quận, huyện"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Select a option and change input text above"
                  onChange={(e) => {
                    getWardValue(e);
                    form.resetFields(["areaWardId", "areaStreetId"]);
                  }}
                  allowClear
                >
                  {district.map((item) => (
                    <Option key={item.id} value={item.id}>
                      {item.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                name="areaWardId"
                label="Phường, xã"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Select a option and change input text above"
                  onChange={(e) => {
                    getStreetValue(e);
                    form.resetFields(["areaStreetId"]);
                  }}
                  allowClear
                >
                  {ward.map((item) => (
                    <Option key={item.id} value={item.id}>
                      {item.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                name="areaStreetId"
                label="Đường, phố"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Select a option and change input text above"
                  onChange={(e) => {
                    handleSelectStreet(e);
                  }}
                  allowClear
                >
                  {street.map((item) => (
                    <Option key={item.id} value={item.id}>
                      {item.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                name="areaDetail"
                label="Chi tiết"
                rules={[{ required: true }]}
              >
                <TextArea
                  showCount
                  minLength={30}
                  maxLength={99}
                  placeholder="Tối thiểu 30 ký tự, tối đa 99 ký tự"
                  style={{ height: 60, resize: "none" }}
                />
              </Form.Item>
            </div>

            <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg mt-4">
              <div className="text-[19px] pb-2 font-bold">
                Thông tin bài viết
              </div>
              <Form.Item
                name="realEstateTitle"
                label="Tiêu đề"
                rules={[{ required: true }]}
              >
                <TextArea
                  showCount
                  minLength={30}
                  maxLength={99}
                  placeholder="Tối thiểu 30 ký tự, tối đa 99 ký tự"
                  style={{ height: 60, resize: "none" }}
                />
              </Form.Item>
              <Form.Item
                name="realEstateDescription"
                label="Mô tả"
                rules={[{ required: true }]}
              >
                <TextArea
                  showCount
                  minLength={30}
                  maxLength={3000}
                  placeholder="Tối thiểu 30 ký tự, tối đa 3.000 ký tự"
                />
              </Form.Item>
            </div>

            <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg mt-4">
              <div className="text-[19px] pb-2 font-bold">
                Thông tin bất động sản
              </div>
              <Form.Item
                name="realEstateArea"
                label="Diện tích"
                rules={[{ required: true }]}
              >
                <Input
                  type="number"
                  className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  placeholder="Nhập diện tích, VD 80"
                  suffix="m²"
                />
              </Form.Item>
              <Form.Item
                name="realEstateValuePrice"
                label="Mức giá"
                rules={[{ required: true }]}
              >
                <Input
                  type="number"
                  placeholder="Nhập giá, VD 12000000"
                  // disabled={disabledPrice}
                />
              </Form.Item>
              <Form.Item
                name="realEstateUnitPrice"
                label="Đơn vị"
                rules={[{ required: true }]}
              >
                <Select>
                  {PRICE_UNIT.map((item) => {
                    return (
                      <Select.Option value={item.id} key={item.id}>
                        {item.name}
                      </Select.Option>
                    );
                  })}
                </Select>
              </Form.Item>
            </div>

            <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg mt-4">
              <div className="text-[19px] pb-2 font-bold">Hình ảnh</div>
              <Form.Item
                label="Upload"
                valuePropName="fileList"
                getValueFromEvent={normFile}
              >
                <Upload
                  action={uploadImages}
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleChange}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </div>
                </Upload>
              </Form.Item>
            </div>

            <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg mt-4">
              <div className="text-[19px] pb-2 font-bold">
                Thông tin liên hệ
              </div>
              <Form.Item
                name="contactName"
                label="Tên liên hệ"
                rules={[{ required: true }]}
              >
                <Input allowClear placeholder="Nhập tên" />
              </Form.Item>
              <Form.Item
                name="contactPhone"
                label="Số điện thoại"
                rules={[{ required: true }]}
              >
                <Input allowClear placeholder="Nhập số điện thoại" />
              </Form.Item>
              <Form.Item
                name="contactEmail"
                label="Email"
                rules={[{ required: true }]}
              >
                <Input allowClear placeholder="Nhập email" />
              </Form.Item>
            </div>

            <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg mt-4">
              <Form.Item>
                <Map
                  location={[
                    currentStreet?.latitude,
                    currentStreet?.longtitude,
                  ]}
                />
              </Form.Item>
            </div>

            <Form.Item>
              <div className="mt-4 flex justify-end items-center space-x-4">
                <Button
                  type="primary"
                  className="bg-primary-color"
                  htmlType="submit"
                >
                  Submit
                </Button>
                <Button onClick={onReset}>Reset</Button>
              </div>
            </Form.Item>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default PostForm;
