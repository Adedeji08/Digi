import React from "react";
import LearnerCoursesPage from "./learner";
import EducatorCoursesPage from "./educator";


const CourseOverview = () => {
  const userRole = localStorage.getItem("role");

  return (
    <div className="min-h-screen">
      {userRole === "learner" ? <LearnerCoursesPage  /> : <EducatorCoursesPage />}
    </div>
  );
};

export default CourseOverview;
