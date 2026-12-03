import { createBrowserRouter } from "react-router-dom";

import Layout from "./Components/layout/layout";
import Home from "./Pages/home/home";
import AdminHome from "./Pages/admin/homeAdmin";
import PostAdd from "./Pages/user/post-add/postAdd";
import PostManagement from "./Pages/user/post-management/postManagement";
import UserInformation from "./Pages/user/information";
import UserManagement from "./Pages/admin/user-management/userManagement";
import AgencyStatic from "./Pages/admin/agency-static/agencyStatic";
import PrizeForAgency from "./Pages/admin/prize-for-agency/prizeForAgency";
import AdminLayout from "./Components/layout/adminLayout";
import PostDetails from "./Pages/user/detail/postDetails";
import PostComp from "./Pages/post/postComp";
import PostEdit from "./Pages/user/post-edit/postEdit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "post",
        element: <PostComp />,
      },
    ],
  },
  {
    path: "/user",
    element: <Layout />,
    children: [
      {
        path: "post-add",
        element: <PostAdd />,
      },
      {
        path: "post-management",
        element: <PostManagement />,
      },
      {
        path: "post-details/:id",
        element: <PostDetails />,
      },
      {
        path: "post-edit/:id",
        element: <PostEdit />,
      },
      {
        path: "information",
        element: <UserInformation />,
      },
    ],
  },
  {
    path: "admin",
    element: <AdminLayout />,
    children: [
      {
        path: "",
        element: <AdminHome />,
      },
      {
        path: "user-management",
        element: <UserManagement />,
      },
      {
        path: "agency-static",
        element: <AgencyStatic />,
      },
      {
        path: "prize-for-agency",
        element: <PrizeForAgency />,
      },
    ],
  },
]);

export default router;
