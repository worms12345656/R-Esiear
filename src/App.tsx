import { ConfigProvider } from "antd";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import "./App.css";
import store from "./redux/store";
import router from "./router";
import vi_VN from "antd/locale/vi_VN";
import WalletContext from "./Components/WalletContext";

function App() {
  return (
    <ConfigProvider
      locale={vi_VN}
      theme={{
        // algorithm: theme.darkAlgorithm,
        token: {
          // colorPrimary: "#EA7C69",
          // colorBgContainer: "#1f1d2b",
          // colorText: "#ffffff",
        },
      }}
    >
      <Provider store={store}>
        <WalletContext>
          <RouterProvider router={router} />
        </WalletContext>
      </Provider>
    </ConfigProvider>
  );
}
export default App;
