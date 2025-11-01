import { Outlet } from "react-router-dom";
import Footer from "../component/Footer";
import Header from "../component/Header";
// import Header from "../component/Header";

const MainLayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer titles="Footer" />
    </div>
  );
};

export default MainLayout;
