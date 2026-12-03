import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Upload } from "antd";
import useUserInformation from "./useUserInformation";

function UserInformation() {
  const {
    isLoading,
    fileList,
    form,
    handleChange,
    onFinish,
    onReset,
    uploadImages,
    normFile,
  } = useUserInformation();

  return isLoading ? (
    <>Loading</>
  ) : (
    <div className="bg-bg-form-1 shadow-lg p-4 rounded-lg mt-4">
      <div className="flex justify-center items-center text-[19px] pb-2 font-bold">
        User Information
      </div>

      <Form
        className="w-full"
        form={form}
        name="control-hooks"
        onFinish={onFinish}
      >
        <Form.Item
          name="email"
          labelCol={{ className: "w-1/6" }}
          label="Email"
          rules={[{ required: true }]}
        >
          <Input disabled />
        </Form.Item>

        <Form.Item label="roleId" hidden name="roleId">
          <Input disabled />
        </Form.Item>

        <Form.Item
          name="walletAddress"
          labelCol={{ className: "w-1/6 text-left" }}
          label="Wallet Address"
        >
          <Input />
        </Form.Item>

        <Form.Item
          labelCol={{ className: "w-1/6" }}
          name="firstName"
          label="First Name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          className="tex"
          labelCol={{ className: "w-1/6" }}
          name="lastName"
          label="Last Name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          labelCol={{ className: "w-1/6" }}
          name="phoneNumber"
          label="Phone Number"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="address"
          labelCol={{ className: "w-1/6" }}
          label="Address"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="dateOfBirth"
          labelCol={{ className: "w-1/6" }}
          label="Date of Birth"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Image"
          labelCol={{ className: "w-1/6" }}
          valuePropName="fileList"
          getValueFromEvent={normFile}
        >
          <Upload
            maxCount={1}
            action={uploadImages}
            fileList={fileList}
            listType="picture-card"
            onChange={handleChange}
          >
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>

        <Form.Item>
          <div className="mt-4 flex justify-end items-center space-x-4">
            <Button
              type="primary"
              className="bg-primary-color"
              htmlType="submit"
            >
              Save
            </Button>
            <Button onClick={onReset}>Clear</Button>
          </div>
        </Form.Item>
      </Form>
    </div>
  );
}

export default UserInformation;
