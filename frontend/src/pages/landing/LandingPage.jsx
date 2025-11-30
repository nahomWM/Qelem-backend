import { Outlet } from "react-router-dom";
import Navbar from "../../components/landing/Navbar/Navbar";
import Footer from "../../components/landing/Footer/Footer";
import ScrollTop, { ScrollToTop } from "../../components/landing/ScrollTop";


const LandingPage = () => {
  return (
    <>
      <Navbar />
      <ScrollTop />
      <ScrollToTop />
      
      {/*  THIS IS WHY HOME IS NOT SHOWING */}
      <div className="min-h-screen">
        <Outlet />
      </div>

      <Footer />
    </>
  );
};

export default LandingPage;
