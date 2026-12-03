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
import { EditableUser, IUser } from "../../../type";
import { useMountEffect } from "../../common/useMountEffect";
import { getAllUser, updateUser } from "../../server/user";
import { LIMIT_DISPLAY_ITEM_PER_PAGE } from "../../ultils/constants";
import { useNavigate } from "react-router";
import { useSearchParams } from "react-router-dom";
import { Role, RoleValue } from "../../ultils/values";
import useUserManagementTable from "./useUserManagementTable";

const UserManagerList = () => {
  const { form, EditableCell, data, mergedColumns, tablePaginationConfig } =
    useUserManagementTable();
  return (
    <>
      <Form form={form} component={false}>
        <Table
          components={{
            body: {
              cell: EditableCell,
            },
          }}
          className="w-full break-all"
          columns={mergedColumns}
          dataSource={data}
          pagination={tablePaginationConfig}
        />
      </Form>
    </>
  );
};

export default UserManagerList;
