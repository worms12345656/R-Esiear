import {
  ContainerOutlined,
  DownOutlined,
  FileDoneOutlined,
  LogoutOutlined,
  PlusCircleOutlined,
  UnorderedListOutlined,
  UserOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { Dropdown, MenuProps } from "antd";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleprovider } from "../../firebase/config";
import { addAdmin } from "../../redux/adminSlice";
import { useDispatch, useSelector } from "../../redux/store";
import { getUser } from "../../server/user";
import logo from "./assets/logo1.png";
import { Role } from "../../ultils/values";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const Header = ({ isAdminLayout }: { isAdminLayout?: boolean }) => {
  const navigate = useNavigate();
  const [isAuth, setIsAuthing] = useState(true);
  const dispatch = useDispatch();
  const setUser = (user: any) => dispatch(addAdmin(user));
  const user = useSelector((state) => state.admin.user);

  const signOutAcount = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.log(err);
    }
  };

  const items: MenuProps["items"] = [
    {
      key: "0",
      label: <Link to="/user/post-add">Đăng tin</Link>,
      icon: <PlusCircleOutlined />,
      disabled: user && !user.roleId,
    },
    {
      key: "1",
      label: <Link to="/user/post-management">Quản lý tin của bạn</Link>,
      icon: <UnorderedListOutlined />,
    },
    {
      key: "2",
      label: <Link to="/admin">Trang chủ Admin</Link>,
      icon: <ContainerOutlined />,
      disabled: user && !user.roleId,
      style:
        user && user.roleId !== Role.Admin
          ? {
              display: "none",
            }
          : {},
    },
    {
      key: "3",
      label: <Link to={`/user/information`}>Thông tin cá nhân</Link>,
      icon: <UserOutlined />,
      disabled: user && !user.roleId,
    },
    {
      key: "4",
      label: <button onClick={signOutAcount}>Đăng xuất</button>,
      icon: <LogoutOutlined />,
    },
  ];

  const signInWithGoogle = async () => {
    setIsAuthing(true);
    try {
      await signInWithPopup(auth, googleprovider);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        getUser(user.uid)
          .then((data) => {
            if (!data.email) {
              setUser({
                id: user.uid,
                email: user.email,
                imageUrl: user.photoURL,
                imageName: "defaultImage.png",
              });
              navigate(`/user/information`);
            } else {
              setUser(data);
            }
          })
          .then(() => {
            setIsAuthing(false);
          });
      } else {
        setIsAuthing(false);
        setUser(null);
        navigate("/");
      }
    });
  }, []);

  return (
    <div className="p-4 flex items-center justify-between bg-bg-home shadow-lg">
      <menu className="flex flex-row items-center">
        <a href="/">
          <div
            className="flex-initial bg-cover w-56 h-16"
            style={{
              backgroundImage: `url('${logo}')`,
            }}
          ></div>
        </a>
        {!isAdminLayout && (
          <>
            <a href="/post?postType=1" className="p-4 text-xl font-bold">
              Bán
            </a>
            <span> | </span>
            <a href="/post?postType=2" className="p-4 text-xl font-bold">
              Cho Thuê
            </a>
          </>
        )}
      </menu>
      {!isAuth && (
        <>
          {user && user?.id ? (
            <div className="flex justify-center items-center space-x-2 pr-4">
              <WalletMultiButton />
              {user.imageUrl && (
                <img
                  className="rounded-full"
                  style={{ width: "48px", height: "48px" }}
                  src={user.imageUrl}
                />
              )}
              <br />
              <div className="user-gmail">{user.email}</div>
              <Dropdown menu={{ items }}>
                <a onClick={(e) => e.preventDefault()}>
                  <DownOutlined />
                </a>
              </Dropdown>
            </div>
          ) : (
            <button
              className="w-[130px] h-[40px] rounded-3xl bg-btn-login text-text-white text-[12px] font-bold px-[32px]"
              onClick={signInWithGoogle}
            >
              Login
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Header;
