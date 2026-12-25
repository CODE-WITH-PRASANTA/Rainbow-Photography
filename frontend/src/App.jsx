import { useEffect, useState, useCallback } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import "./App.css";

// ---------- Loader ----------
import Loader from "./Components/Loader/Loader";

// ---------- Common Layout ----------
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

// ---------- Pages ----------
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Galary from "./Pages/Galary/Galary";
import Pricing from "./Pages/Pricing/Pricing";
import Contact from "./Pages/Contact/Contact";
import MainFaq from "./Pages/MainFaq/MainFaq";
import FloatingIcons from "./Components/FloatingIcons/FloatingIcons";

import Servicemain from "./Pages/Servicemain/Servicemain";
import EnquireForm from "./Components/EnquireForm/EnquireForm";
import MaternityShoot from "./Pages/MaternityShoot/MaternityShoot";
import BirthdaySpecial from "./Pages/BirthdaySpecial/BirthdaySpecial";
import BabyShoot from "./Pages/BabyShoot/BabyShoot";
import AdvertiseShoot from "./Pages/AdvertiseShoot/AdvertiseShoot";
import PreAndPostWeeding from "./Pages/PreAndPostWeeding/PreAndPostWeeding";
import BridalShoot from "./Pages/BridalShoot/BridalShoot";
import Blog from "./Pages/Blog/Blog";
import BlogDetails from "./Pages/BlogDetails/BlogDetails";


// ---------- Scroll To Top ----------
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
};

// ---------- Main App ----------
function App() {
  // true on every fresh page load or refresh.
  // Not saved anywhere, so moving between pages never shows it again.
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => setLoading(false), []);

  // Stop page scrolling while the loader is visible
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <BrowserRouter>
      {/* Loader: only on first open / refresh */}
      {loading && <Loader onComplete={handleLoaderComplete} />}

      <ScrollToTop />

      {/* Navbar */}
      <Navbar />

      {/* Application Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/showcase" element={<Galary />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog/>} />
        <Route path="/blog-details" element={<BlogDetails/>} />

        <Route path="/faq" element={<MainFaq />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/servicemain" element={<Servicemain />} />
        <Route path="/service/maternity" element={<MaternityShoot />} />

        <Route path="/service/birthday" element={<BirthdaySpecial />} />
        <Route path="/service/baby-shoot" element={<BabyShoot />} />
        
        <Route path="/service/advertise" element={<AdvertiseShoot />} />
        <Route path="/service/wedding" element={<PreAndPostWeeding />} />
        <Route path="/service/bridal" element={<BridalShoot/>} />
      </Routes>

      {/* Common Footer Sections */}
      <Footer />

      {/* Hidden while the loader is showing */}
      {!loading && <FloatingIcons />}
      {!loading && <EnquireForm />}
    </BrowserRouter>
  );
}

export default App;