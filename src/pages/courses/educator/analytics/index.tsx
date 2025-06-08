import React, { useState } from "react";
import CourseMetrics from "./course-stat";
import StudentDashboard from "../../../../components/charts/line-chart";
import StudentActivityChart from "../../../../components/charts/bar-chart";
import { AnalyticsData } from "../../../../components/types";
import CourseTable from "./course-table";
import { Link } from "react-router-dom";

const CourseAnalytics = () => {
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
      views: "42",
      avg: 8.24,
      completion: "100%",
      rating: "4.8",
    },
    {
      _id: "2",
      lesson: "User Research Methods",
      views: "39",
      avg: 12.05,
      completion: "93%",
      rating: "4.8",
    },
    {
      _id: "3",
      lesson: "Creating User Personas",
      views: "36",
      avg: 15.32,
      completion: "86%",
      rating: "4.9",
    },
    {
      _id: "4",
      lesson: "Wireframing Basics",
      views: "33",
      avg: 18.47,
      completion: "79%",
      rating: "4.7",
    },
    {
      _id: "5",
      lesson: "Prototyping Your Design",
      views: "28",
      avg: 14.12,
      completion: "67%",
      rating: "4.5",
    },
  ]);

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <div className="mb-8">
          <h1 className="text-2xl flex gap-4 font-bold text-gray-900 mb-2">
            <Link to={"/courses"}>
              <svg
                width="38"
                height="42"
                viewBox="0 0 38 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="1" y="1" width="36" height="40" rx="6" fill="white" />
                <rect
                  x="1"
                  y="1"
                  width="36"
                  height="40"
                  rx="6"
                  stroke="#8EC5FF"
                />
                <path
                  d="M15.5208 21.8333L19.6042 25.9167C19.7708 26.0833 19.8507 26.2778 19.8437 26.5C19.8368 26.7222 19.75 26.9167 19.5833 27.0833C19.4167 27.2361 19.2222 27.316 19 27.3229C18.7778 27.3299 18.5833 27.25 18.4167 27.0833L12.9167 21.5833C12.8333 21.5 12.7743 21.4097 12.7396 21.3125C12.7049 21.2153 12.6875 21.1111 12.6875 21C12.6875 20.8889 12.7049 20.7847 12.7396 20.6875C12.7743 20.5903 12.8333 20.5 12.9167 20.4167L18.4167 14.9167C18.5694 14.7639 18.7604 14.6875 18.9896 14.6875C19.2187 14.6875 19.4167 14.7639 19.5833 14.9167C19.75 15.0833 19.8333 15.2812 19.8333 15.5104C19.8333 15.7396 19.75 15.9375 19.5833 16.1042L15.5208 20.1667H24.8333C25.0694 20.1667 25.2674 20.2465 25.4271 20.4062C25.5868 20.566 25.6667 20.7639 25.6667 21C25.6667 21.2361 25.5868 21.434 25.4271 21.5938C25.2674 21.7535 25.0694 21.8333 24.8333 21.8333H15.5208Z"
                  fill="#1447E6"
                />
              </svg>
            </Link>
            UX Design Fundamentals
          </h1>
          <p className="text-gray-600 mt-3">
            Here's what's happening with your courses today.
          </p>
        </div>

        {/* Time Filter */}
        <section className="lg:flex gap-2">
          <div className="flex gap-1 mb-8 h-[40px] w-full md:w-fit py-[2px] rounded-lg bg-[#E0E7FF] overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                disabled={isLoading}
                className={`px-4 text-sm rounded-lg transition-colors flex-shrink-0 relative ${
                  activeTab === tab
                    ? "bg-[#FFFFFF] text-[#1F2937]"
                    : "text-[#4F46E5] hover:text-gray-900 hover:bg-gray-100"
                } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {tab}
                {isLoading && activeTab === tab && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
          <button className="flex gap-2 h-[40px] justify-center items-center px-2 rounded-lg border border-[#1C398E]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 12.9788C9.88893 12.9788 9.78476 12.9615 9.68754 12.9268C9.59032 12.892 9.50004 12.833 9.41671 12.7497L6.41671 9.74967C6.25004 9.58301 6.17018 9.38856 6.17712 9.16634C6.18407 8.94412 6.26393 8.74967 6.41671 8.58301C6.58337 8.41634 6.78129 8.32954 7.01046 8.32259C7.23962 8.31565 7.43754 8.39551 7.60421 8.56217L9.16671 10.1247V4.16634C9.16671 3.93023 9.24657 3.73231 9.40629 3.57259C9.56601 3.41287 9.76393 3.33301 10 3.33301C10.2362 3.33301 10.4341 3.41287 10.5938 3.57259C10.7535 3.73231 10.8334 3.93023 10.8334 4.16634V10.1247L12.3959 8.56217C12.5625 8.39551 12.7605 8.31565 12.9896 8.32259C13.2188 8.32954 13.4167 8.41634 13.5834 8.58301C13.7362 8.74967 13.816 8.94412 13.823 9.16634C13.8299 9.38856 13.75 9.58301 13.5834 9.74967L10.5834 12.7497C10.5 12.833 10.4098 12.892 10.3125 12.9268C10.2153 12.9615 10.1112 12.9788 10 12.9788ZM5.00004 16.6663C4.54171 16.6663 4.14935 16.5031 3.82296 16.1768C3.49657 15.8504 3.33337 15.458 3.33337 14.9997V13.333C3.33337 13.0969 3.41324 12.899 3.57296 12.7393C3.73268 12.5795 3.9306 12.4997 4.16671 12.4997C4.40282 12.4997 4.60074 12.5795 4.76046 12.7393C4.92018 12.899 5.00004 13.0969 5.00004 13.333V14.9997H15V13.333C15 13.0969 15.0799 12.899 15.2396 12.7393C15.3993 12.5795 15.5973 12.4997 15.8334 12.4997C16.0695 12.4997 16.2674 12.5795 16.4271 12.7393C16.5868 12.899 16.6667 13.0969 16.6667 13.333V14.9997C16.6667 15.458 16.5035 15.8504 16.1771 16.1768C15.8507 16.5031 15.4584 16.6663 15 16.6663H5.00004Z"
                fill="#1C398E"
              />
            </svg>
            Export
          </button>
        </section>
      </div>
      <CourseMetrics />

      <StudentDashboard />

      <StudentActivityChart />

      <CourseTable data={tableData} />
    </div>
  );
};

export default CourseAnalytics;
