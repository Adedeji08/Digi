import React, { useState } from "react";
import { Link } from "react-router-dom";
import CourseMetrics from "./metrics";

import { AnalyticsData } from "../../components/types";
import StudentDashboard from "../../components/charts/line-chart";
import StudentActivityChart from "../../components/charts/bar-chart";
import AnalyticsTable from "./analytics-table";

const TotalCourseAnalytics = () => {
  const [activeTab, setActiveTab] = useState("Last 7 days");
  const [isLoading, setIsLoading] = useState(false);
  const tabs = ["Today", "Last 7 days", "Last 30 days", "Custom range"];
  const handleTabChange = async (tab: string) => {
    setIsLoading(true);
    setActiveTab(tab);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsLoading(false);
  };
  const [tableData, setTableData] = React.useState<AnalyticsData[]>([
    {
      _id: "1",
      lesson: "Introduction to UX Design",
      views: "50000",
      avg: 200.24,
      completion: "100%",
      rating: "4.8",
    },
    {
      _id: "2",
      lesson: "User Research Methods",
      views: "19000",
      avg: 89.05,
      completion: "93%",
      rating: "4.8",
    },
    {
      _id: "3",
      lesson: "Creating User Personas",
      views: "36000",
      avg: 150.32,
      completion: "86%",
      rating: "4.9",
    },
    {
      _id: "4",
      lesson: "Wireframing Basics",
      views: "23000",
      avg: 180.47,
      completion: "79%",
      rating: "4.7",
    },
    {
      _id: "5",
      lesson: "Prototyping Your Design",
      views: "28000",
      avg: 140.12,
      completion: "67%",
      rating: "4.5",
    },
  ]);

  return (
    <div className="p-6">
      <div className="lg:flex justify-between"></div>
      <CourseMetrics />

      <StudentDashboard />

      <StudentActivityChart />

      <AnalyticsTable data={tableData} />
    </div>
  );
};

export default TotalCourseAnalytics;
