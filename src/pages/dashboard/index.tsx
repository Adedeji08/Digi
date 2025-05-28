import React from "react";
import { useSearchParams } from "react-router-dom";

const DashboardOverview = () => {
  const userToken = localStorage.getItem("token");
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  return (
    <div className="flex justify-center h-screen items-center text-center">
      Dashboard Overview Coming Soon
    </div>
  );
};

export default DashboardOverview;
