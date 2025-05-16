import { useRoutes } from "react-router-dom";
import LandingPage from "../pages/landing";
import Pricing from "../pages/pricing";
import SignUp from "../pages/auth/signup";
import Usage from "../pages/auth/usage";
import SignIn from "../pages/auth/signin";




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
      path: "/signup",
      element: <SignUp />,
    },
     {
      path: "/signin",
      element: <SignIn />,
    },
         {
      path: "/usage",
      element: <Usage />,
    },
     {
      path: "/pricing",
      element: <Pricing />,
    },
  
  ]);
}