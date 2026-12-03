import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { auth } from "../../firebase/config";
import { Card, Col, Row } from "antd";
import Statistic from "antd/es/statistic/Statistic";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { getAllUser, getTotalUser, getUser } from "../../server/user";
import { useSelector } from "../../redux/store";
import { getTotalRealEstate } from "../../server/realEstate";
import { Role } from "../../ultils/values";

function AdminHome() {
  const [userStatic, setUserStatic] = useState(0);
  const [postStatic, setPostStatic] = useState(0);
  const user = useSelector((state) => state.admin.user);
  const navigate = useNavigate();

  useEffect(() => {
    user.id && user.roleId !== Role.Admin && navigate("/");
    getTotalUser().then((totalUsers) => setUserStatic(totalUsers));
    getTotalRealEstate().then((totalPost) => setPostStatic(totalPost));
  }, [user]);

  return (
    <div className=" bg-bg-home">
      <Row gutter={16}>
        <Col span={12}>
          <Card
            bordered={false}
            onClick={() => {
              navigate("/admin/user-management");
            }}
          >
            <Statistic
              title="User"
              value={userStatic}
              precision={0}
              valueStyle={{ color: "#3f8600" }}
              // prefix={<ArrowUpOutlined />}
              // suffix="%"
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card
            bordered={false}
            onClick={() => {
              navigate("/admin/agency-static");
            }}
          >
            <Statistic
              title="Post"
              value={postStatic}
              valueStyle={{ color: "#cf1322" }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default AdminHome;
