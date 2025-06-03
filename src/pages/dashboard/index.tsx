import React, { useEffect, useState } from "react";

import Educator from "./educator";
import Learner from "./learner";
import { Profile } from "../../components/types";
import useRequest from "../../components/hooks/use-req";


const DashboardOverview = () => {
  const [user, setUser] = useState<Profile | null>(null);
  const userToken = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  const { makeRequest: getProfile } = useRequest("/auth/user", "GET", {
    Authorization: `Bearer ${userToken}`,
  });

  useEffect(() => {
    const fetchData = async () => {
      const [response] = await getProfile();
      setUser(response?.data);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen mt-20">
      {userRole === "learner" ? <Learner profile={user} /> : <Educator profile={user}/>}
    </div>
  );
};

export default DashboardOverview;
