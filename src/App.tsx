import "./App.css";
// import Toast from "./components/toast";
import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import RoutesWrapper from "./routes/route-wrapper";
import Navbar from "./components/layouts/navbar";
import Toast from "./components/toast";


const App: React.FC = () => {
  const location = useLocation();



  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const navRootes = [
    "/",
    "/pricing",
  ];

  const showOffset = useMemo((): boolean => {
    let show = false;
    for (let i = 0; i < navRootes.length; i++) {
      if (location.pathname === navRootes[i]) {
        show = true;
        break;
      }
    }
    return show;
  }, [location.pathname]);

  return (
   
      <>
        {/* {navRootes.includes(location.pathname) && <Navbar />} */}
        {showOffset && <div className="h-[80px] w-full"></div>}
        <RoutesWrapper />
        <Toast />
      </>
  );
};

export default App;