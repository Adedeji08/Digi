import { useRoutes } from "react-router-dom";
import LandingPage from "../pages/landing";
import Pricing from "../pages/pricing";
import SignUp from "../pages/auth/signup";
import Usage from "../pages/auth/usage";
import SignIn from "../pages/auth/signin";
import ForgotPassword from "../pages/auth/forgot-password";
import ResetPassword from "../pages/auth/reset-password";
import MainRoutes from "./main-routes";
import Landing from "./landing";
// ================|| ROUTING RENDER ||================ //

export default function ThemeRoutes() {
  return useRoutes([
    Landing,
    ...MainRoutes,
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
      path: "/forgot-password",
      element: <ForgotPassword />,
    },
    {
      path: "/reset-password",
      element: <ResetPassword />,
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
