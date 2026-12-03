import { Outlet } from "react-router";
import Footer from "./footer";
import Header from "./header";
import SideMenu from "./sideMenu";

function AdminLayout() {
  return (
    <div>
      <Header isAdminLayout />
      <div>
        <SideMenu />
      </div>
      {/* <Footer /> */}
    </div>
  );
}

export default AdminLayout;
