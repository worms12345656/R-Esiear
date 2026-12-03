import {
  BarChartOutlined,
  BarsOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  TrophyOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Button, Layout, Menu } from "antd";
import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Footer from "./footer";

const { Content, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

function SideMenu() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  function getItem(
    label: string,
    key: React.Key,
    icon?: React.ReactNode,
    path?: string,
    children?: MenuItem[]
  ): MenuItem {
    return {
      label,
      key,
      icon,
      children,
      onClick: () => {
        if (path) {
          navigate(path);
        }
      },
    } as MenuItem;
  }

  const adminItems: MenuItem[] = [
    getItem("Trang chủ", "1", <BarsOutlined />, "/admin"),
    getItem(
      "Quản lý người dùng",
      "2",
      <UserOutlined />,
      "/admin/user-management"
    ),
    getItem(
      "Biểu đồ hoạt động",
      "3",
      <BarChartOutlined />,
      "/admin/agency-static"
    ),
    getItem("Khen thưởng", "4", <TrophyOutlined />, "/admin/prize-for-agency"),
  ];

  const selectedRoute = (pathname: string) => {
    switch (pathname) {
      default:
        return ["1"];
      case "/admin/user-management":
        return ["2"];
      case "/admin/agency-static":
        return ["3"];
      case "/admin/prize-for-agency":
        return ["4"];
    }
  };

  return (
    <div className="flex">
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        trigger={null}
        className="!bg-bg-home border-menu sticky top-0 h-sideMenu"
      >
        {/* <div
          style={{
            paddingLeft: collapsed ? "8px" : "24px",
          }}
        ></div> */}
        <div className="relative">
          <Menu
            selectedKeys={selectedRoute(location.pathname)}
            mode="inline"
            items={adminItems}
            style={{}}
            className="h-sideMenu py-2 w-full"
          />
          <Button
            type="text"
            className="absolute bottom-0 right-2"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
        </div>
      </Sider>
      <Content style={{ margin: "0 16px" }} className="w-full ">
        <div
          style={{
            padding: 24,
          }}
        >
          <Outlet />
        </div>

        <Footer />
      </Content>
    </div>
  );
}

export default SideMenu;
