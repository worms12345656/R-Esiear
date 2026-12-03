import {
  Form,
  Input,
  InputNumber,
  Popconfirm,
  Select,
  SelectProps,
  Tag,
  Typography,
} from "antd";
import Table, { TablePaginationConfig } from "antd/es/table";
import { useState } from "react";
import { EditableUser, IPostEdit, IUser } from "../../../type";
import { useMountEffect } from "../../common/useMountEffect";
import { getAllUser, updateUser } from "../../server/user";
import { LIMIT_DISPLAY_ITEM_PER_PAGE } from "../../ultils/constants";
import { useNavigate } from "react-router";
import { useSearchParams } from "react-router-dom";
import { Role, RoleValue } from "../../ultils/values";

type IUserManager = IUser & { id: string; key: string };

const useUserManagementTable = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [editingKey, setEditingKey] = useState("");

  const handleEdit = (record: Partial<IUserManager> & { id: React.Key }) => {
    form.setFieldsValue({ name: "", email: "", ...record });
    setEditingKey(record.id.toString());
  };

  const isEditing = (record: IUserManager) =>
    record.id.toString() === editingKey;
  const cancel = () => {
    setEditingKey("");
  };

  const [data, setData] = useState<IUserManager[]>();

  const saveUser = async (id: string) => {
    try {
      const row = (await form.validateFields()) as IUserManager;
      const newData = data ? [...data] : [];

      const index = newData.findIndex((item) => id === item.id);
      if (index > -1) {
        const item = newData[index];
        newData.splice(index, 1, {
          ...item,
          ...row,
        });

        updateUser(id, {
          ...item,
          ...row,
        });
        setData(newData);
        setEditingKey("");
      } else {
        newData.push(row);
        setData(newData);
        setEditingKey("");
      }
    } catch (errInfo) {
      console.log("Validate Failed:", errInfo);
    }
  };
  const options: SelectProps["options"] = [
    {
      label: "CLIENT",
      value: "03",
    },
    {
      label: "AGENCY",
      value: "02",
    },
  ];
  const EditableCell: React.FC<EditableUser> = ({
    editing,
    dataIndex,
    title,
    inputType,
    record,
    index,
    children,
    ...restProps
  }) => {
    const inputNode =
      inputType === "number" ? (
        <InputNumber />
      ) : inputType === "select" ? (
        <Select options={options} />
      ) : (
        <Input />
      );

    return (
      <td {...restProps}>
        {editing ? (
          <Form.Item
            name={dataIndex}
            style={{ margin: 0 }}
            rules={[
              {
                required: true,
                message: `Please Input ${title}!`,
              },
            ]}
          >
            {inputNode}
          </Form.Item>
        ) : (
          children
        )}
      </td>
    );
  };
  const columns = [
    {
      title: "User",
      dataIndex: "photoLink",
      key: "photoLink",
      render: (_: any, record: IUserManager) => (
        <div
          className="w-[48px] aspect-[1/1] bg-cover bg-no-repeat rounded-lg"
          style={{
            backgroundImage: `url(${record.imageUrl})`,
          }}
        ></div>
      ),
    },
    {
      title: "First Name",
      dataIndex: "firstName",
      key: "firstName",
      editable: true,
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      key: "lastName",
      editable: true,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      editable: true,
    },
    {
      title: "Role",
      key: "roleId",
      dataIndex: "roleId",
      editable: true,

      render: (_: any, record: IUserManager) => {
        let color =
          record.roleId === Role.Client
            ? "green"
            : record.roleId === Role.Admin
            ? "red"
            : "geekblue";
        return (
          <Tag color={color} key={record.id}>
            {RoleValue.filter(
              (item) => item.value === record.roleId
            )[0].text.toUpperCase()}
          </Tag>
        );
      },
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (_: any, record: IUserManager) => {
        const editable = isEditing(record);
        return editable ? (
          <span>
            <Typography.Link
              onClick={() => saveUser(record.id)}
              style={{ marginRight: 8 }}
            >
              Save
            </Typography.Link>
            <Popconfirm
              title="Sure to cancel?"
              onConfirm={cancel}
              style={{ color: "black" }}
            >
              <a>Cancel</a>
            </Popconfirm>
          </span>
        ) : (
          <Typography.Link
            disabled={editingKey !== ""}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Typography.Link>
        );
      },
    },
  ];
  const mergedColumns = columns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: IUserManager) => ({
        record,
        inputType:
          col.dataIndex === "name"
            ? "text"
            : col.dataIndex === "roleId"
            ? "select"
            : "",
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    };
  });

  const tablePaginationConfig: TablePaginationConfig = {
    current: Number(searchParams.get("page")) || 1,
    pageSize: LIMIT_DISPLAY_ITEM_PER_PAGE,
    onChange: (page) => {
      navigate(`/admin/user-management?page=${page}`);
    },
  };

  useMountEffect(() => {
    const data: IUserManager[] = [];
    getAllUser()
      .then((users) => {
        users.forEach((user) =>
          data.push({ ...(user.data() as IUser), id: user.id, key: user.id })
        );
      })
      .then(() => {
        setData(data);
      });
  });

  return {
    form,
    EditableCell,
    mergedColumns,
    data,
    tablePaginationConfig,
  } as const;
};

export default useUserManagementTable;
