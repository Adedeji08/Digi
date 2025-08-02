import React, { useState } from "react";
import { Clock } from "lucide-react";
import { Profile } from "../../../components/types";
import Aare from "../../../assets/images/educator/Aare.svg";
import {
  RateIcon,
  TCourses,
  TEarn,
  TopIcon,
  TotalIcon,
  TViews,
  ViewIcon,
} from "../../../assets/icons";
import CourseListing from "../../../components/dashboard/learners/course-card";
import { Link } from "react-router-dom";
interface UserProfile {
  profile: Profile | null;
}
type TabKey = "Today" | "Last 7 days" | "Last 30 days" | "Custom range";

const statsData: Record<
  TabKey,
  {
    students: number;
    courses: number;
    views: number;
    earnings: number;
  }
> = {
  Today: {
    students: 820,
    courses: 8,
    views: 1480,
    earnings: 320000,
  },
  "Last 7 days": {
    students: 1245,
    courses: 13,
    views: 2456,
    earnings: 400000,
  },
  "Last 30 days": {
    students: 2850,
    courses: 1217,
    views: 7150,
    earnings: 750000,
  },
  "Custom range": {
    students: 1090,
    courses: 936,
    views: 1980,
    earnings: 730000,
  },
};

const Educator: React.FC<UserProfile> = ({ profile }) => {
  const [activeTab, setActiveTab] = useState<TabKey>("Last 7 days");
  const [stats, setStats] = useState(statsData["Last 7 days"]);
  const [isLoading, setIsLoading] = useState(false);
  const tabs: TabKey[] = [
    "Today",
    "Last 7 days",
    "Last 30 days",
    "Custom range",
  ];

  const handleTabChange = async (tab: TabKey) => {
    setIsLoading(true);
    setActiveTab(tab);

    await new Promise((resolve) => setTimeout(resolve, 500));

    setStats(statsData[tab]); // ✅ no TS error now

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {profile?.fullname} 👋
        </h1>
        <p className="text-gray-600">
          Here's what's happening with your courses today.
        </p>
      </div>

      {/* Share Expertise Section */}
      <div
        className="bg-[#2273D1] rounded-xl p-6 mb-8 text-white relative overflow-hidden"
        style={{
          backgroundImage: `url(${Aare})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right",
          backgroundSize: "contain",
        }}
      >
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20"></div>
        <div className="relative z-10 max-w-md">
          <h2 className="text-xl font-bold mb-4">
            Share your expertise with students around the world.
          </h2>
          <Link
            to="/create-courses"
            className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
          >
            Create new course
          </Link>
        </div>
      </div>

      {/* Time Filter */}
      <div className="flex gap-1 mb-8 md:h-[34px] h-[40px] w-full md:w-fit py-[2px] rounded-lg bg-[#E0E7FF] overflow-x-auto scrollbar-hide">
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

      <div className="lg:grid lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex justify-between items-center gap-3 mb-2">
            <span className="text-sm text-gray-600">Total students</span>
            <TotalIcon />
          </div>
          <div className="text-2xl justify-between font-bold text-gray-900 mb-1">
            {stats.students.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">↗ +18.2% vs last period</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex justify-between items-center gap-3 mb-2">
            <span className="text-sm text-gray-600">Total courses</span>
            <TCourses />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {" "}
            {stats.courses}
          </div>
          <div className="text-sm text-gray-500">↗ 0% vs last period</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex justify-between items-center gap-3 mb-2">
            <span className="text-sm text-gray-600">Total course views</span>
            <TViews />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {" "}
            {stats.views.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">↗ +1% vs last period</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex justify-between items-center gap-3 mb-2">
            <span className="text-sm text-gray-600">Total earnings</span>
            <TEarn />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {" "}
            ₦{stats.earnings.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">↗ +185.1% vs last period</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Live Classes */}
        <div className="bg-white col-span-2 rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Upcoming live classes
            </h3>
            <button className="text-[#1C398E] flex gap-3 text-sm hover:underline">
              View all
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.125 10.7498H4.74958C4.53722 10.7498 4.35917 10.6784 4.21542 10.5355C4.07181 10.3925 4 10.2155 4 10.0042C4 9.79296 4.07181 9.61442 4.21542 9.46859C4.35917 9.32275 4.53722 9.24984 4.74958 9.24984H13.125L9.45396 5.5788C9.3041 5.42893 9.22917 5.25331 9.22917 5.05192C9.22917 4.85053 9.30556 4.67012 9.45833 4.51067C9.61111 4.36456 9.78819 4.2915 9.98958 4.2915C10.191 4.2915 10.3667 4.36664 10.5169 4.51692L15.4708 9.47713C15.5458 9.55227 15.6007 9.63366 15.6354 9.7213C15.6701 9.80893 15.6875 9.90289 15.6875 10.0032C15.6875 10.1033 15.6701 10.1973 15.6354 10.285C15.6007 10.3727 15.5486 10.4512 15.4792 10.5207L10.5208 15.479C10.3681 15.6318 10.1944 15.7047 10 15.6978C9.80556 15.6908 9.63194 15.6143 9.47917 15.4682C9.32639 15.3087 9.25 15.1271 9.25 14.9234C9.25 14.7198 9.32639 14.5439 9.47917 14.3957L13.125 10.7498Z"
                  fill="#1C398E"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            <div className="border-[#F8FAFC] bg-[#F8FAFC] pl-4">
              <h4 className="font-medium flex justify-between text-gray-900 mb-1">
                Introduction to UX design principles
                <button className="ml-auto bg-blue-700 text-white px-3 py-1 rounded-full text-xs hover:bg-blue-500 transition-colors">
                  Today
                </button>
              </h4>
              <p className="text-sm text-gray-500 mb-2">
                Entrepreneurship course
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span className="bg-[#DCF6FD] p-1 rounded">
                  10:00 am - 11:00 am
                </span>
              </div>
            </div>

            <div className="border-[#F8FAFC] bg-[#F8FAFC] pl-4">
              <h4 className="font-medium flex justify-between text-gray-900 mb-1">
                Advanced JavaScript concepts
                <span className="ml-auto font-normal text-gray-500">
                  Tomorrow
                </span>
              </h4>
              <p className="text-sm text-gray-500 mb-2">
                Web development course
              </p>
              <div className="flex items-cente r gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span className="bg-[#DCF6FD] p-1 rounded">
                  2:00 pm - 3:40 pm
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Highlights */}
        <div className="bg-[#F8FAFC] col-span-1 rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Performance highlights
          </h3>

          <div className="space-y-4">
            <div className="flex bg-white p-2 border items-center gap-3">
              <TopIcon />
              <div className="flex-1">
                <p className="text-sm text-gray-500">
                  Top performing course this Week
                </p>
                <p className="font-medium text-gray-900">
                  Machine Learning Basics
                </p>
              </div>
            </div>

            <div className="flex bg-white border p-2 items-center gap-3">
              <ViewIcon />
              <div className="flex-1">
                <p className="text-sm text-gray-500">
                  Most viewed course today
                </p>
                <p className="font-medium text-gray-900">
                  Python for Beginners
                </p>
              </div>
            </div>

            <div className="flex bg-white p-2 border items-center gap-3">
              <RateIcon />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Average completion rate</p>
                <p className="font-medium text-gray-900">87.5%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:w-[68%]">
        <CourseListing />
      </div>
    </div>
  );
};

export default Educator;
