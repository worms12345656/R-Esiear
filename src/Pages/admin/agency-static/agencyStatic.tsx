import { Column, Line } from "@ant-design/plots";
import { useState } from "react";
import { IAgencyStatic } from "../../../../type";
import { useMountEffect } from "../../../common/useMountEffect";
import { getRealEstateForChart } from "../../../server/realEstate";
import useAgencyStatic from "./useAgencyStatic";

function AgencyStatic() {
  const { lineConfig, columnConfig } = useAgencyStatic();
  return (
    <div className="bg p-6">
      <h3 className="text-2xl font-bold py-4">
        Tình trạng bài đăng trong 5 tháng gần đây
      </h3>
      <Line {...lineConfig} />
      <h3 className="text-2xl font-bold pb-4">
        Số lượng người dùng trong 5 tháng gần đây
      </h3>
      <Column {...columnConfig} />
    </div>
  );
}
export default AgencyStatic;
