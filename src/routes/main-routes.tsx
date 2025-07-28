import DashboardOverview from "../pages/dashboard";
import AuthGuard from "../utils/route-guard/auth-guard";
import Mainlayout from "../components/layouts/index";
import CourseOverview from "../pages/courses";
import ExploreCourses from "../pages/courses/learner/details";
import CreateCourses from "../pages/courses/educator/create-courses";
import CourseAnalytics from "../pages/courses/educator/analytics";
import TotalCourseAnalytics from "../pages/analytics";

interface RouteConfig {
  path: string;
  title?: string;
}

export interface RouteConfigMap {
  overview: RouteConfig;
  orders: RouteConfig;
  withdrawals: RouteConfig;
  createOrder: RouteConfig;
  withdrawalDetails: RouteConfig;
  [key: string]: RouteConfig;
}

export const routeConfig: RouteConfigMap = {
  overview: {
    path: "overview",
    title: "Overview",
  },
  orders: {
    path: "orders",
    title: "Orders",
  },
  withdrawals: {
    path: "withdrawals",
    title: "Withdrawals",
  },
  createOrder: {
    path: "create-order",
    title: "Create Order",
  },
  analytics: {
    path: "analytics",
    title: "Analytics",
  },
  withdrawalDetails: {
    path: "withdrawal/details/:id",
  },
};

// =======|| MAIN ROUTING ||========= //
const MainRoutes = [
  {
    path: "/",
    element: (
      <AuthGuard>
        <Mainlayout />
      </AuthGuard>
    ),
    children: [
      { path: "/dashboard", element: <DashboardOverview /> },
      {
        path: "/courses",
        element: <CourseOverview />,
      },
       {
        path: "/explore",
        element: <ExploreCourses />,
      },
       {
        path: "/create-courses",
        element: <CreateCourses />,
      },
        {
        path: "/course-analytics/:id",
        element: <CourseAnalytics />,
      },
       {
        path: "/analytics",
        element: <TotalCourseAnalytics />,
      },
    ],
  },
];

export default MainRoutes;
