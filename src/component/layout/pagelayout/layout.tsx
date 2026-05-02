import Header from "../header/header";
import Footer from "../footer/footer";
import "./pagelayout.css";
import { Outlet } from "react-router-dom";
import SideNavbar from "../sidenavbar/sidenavbar";
import Breadcrumbs from "../../common/breadcrumbs/Breadcrumbs";

const Pagelayout = () => {
  return (
    <>
      <div className="pageLayoutWrapper">
        <Header></Header>
        <main className="mainContentWrapper">
          <div className="leftSidenav">
            <SideNavbar />
          </div>
          <div className="rightSectionContainer">
            <div className="content-main">
               <Breadcrumbs />
              <Outlet />
            </div>
            <Footer></Footer>
          </div>
        </main>
    
      </div>
    </>
  );
};
export default Pagelayout;
