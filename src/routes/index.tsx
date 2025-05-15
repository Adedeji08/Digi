import { useRoutes } from "react-router-dom";
import LandingPage from "../pages/landing";
import Pricing from "../pages/pricing";




// ================|| ROUTING RENDER ||================ //

export default function ThemeRoutes() {
  return useRoutes([
    // Landing,
    // ...MainRoutes,
    {
      path: "/",
      element: <LandingPage />,
    },
     {
      path: "/pricing",
      element: <Pricing />,
    },
  
  ]);
}