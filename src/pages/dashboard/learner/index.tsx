import React, { useState } from "react";
import { Calendar, Clock, TrendingUp, BarChart3, Target } from "lucide-react";
import { Profile } from "../../../components/types";
import {
  BlankIcon,
  DoneIcon,
  FireIcon,
  LearningIcon,
  SpotIcon,
  TagImage,
  TechIcon,
} from "../../../assets/icons";
import StarImage from "../../../assets/images/Learner/star.svg";
import { Link } from "react-router-dom";
import CourseCard, { Course } from "../../../components/dashboard/learners/course-card";

interface UserProfile {
  profile: Profile | null;
}


const courses: Course[] = [
  {
    id: 1,
    providerLogo: "S",
    providerName: "Surfspot",
    title: "Full Stack Development with MERN",
    instructor: "Amina Diallo",
    rating: 4.6,
    level: "Beginner",
    duration: 6,
    type: "Professional Certificate"
  },
  {
    id: 2,
    providerLogo: "T",
    providerName: "Tech4Africa",
    title: "Responsive Web Design",
    instructor: "Kwame Osei",
    rating: 4.9,
    level: "Intermediate",
    duration: null,
    type: "Course" // This must exactly match one of the CourseType values
  },
  {
    id: 3,
    providerLogo: "S",
    providerName: "Surfspot",
    title: "Digital Marketing Essentials",
    instructor: "Amina Diallo",
    rating: 4.6,
    level: "Beginner",
    duration: 6,
    type: "Professional Certificate"
  }
];

const Learner: React.FC<UserProfile> = ({ profile }) => {
  const [selectedDay, setSelectedDay] = useState("Mon");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {profile?.fullname} 👋
        </h1>
        <p className="text-gray-700 text-base">
          Get ready to dive back into your learning journey!
        </p>
      </div>

      {/* AI Recommendations Section */}
      <div
        className="bg-[#4F39F6] rounded-xl p-6 mb-8 text-white relative overflow-hidden"
        style={{
          backgroundImage: `url(${StarImage})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right",
          backgroundSize: "contain",
        }}
      >
        <div className="max-w-md">
          <p className="text-sm font-medium mb-2 opacity-90">
            AI-POWERED RECOMMENDATIONS JUST FOR YOU
          </p>
          <h2 className="text-xl font-bold mb-4">
            Explore courses tailored to your learning journey.
          </h2>
          <button className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
            See Recommendations
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-4">
          {/* Continue Learning */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Continue learning
            </h3>
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="lg:flex gap-4">
              
                  <LearningIcon />
            
                <div className="flex-1 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.963135"
                        width="24"
                        height="24"
                        rx="12"
                        fill="#F0F0F1"
                      />
                      <path
                        d="M8.24313 18V6.64H12.0191C13.8325 6.64 15.2245 7.136 16.1951 8.128C17.1765 9.10933 17.6671 10.512 17.6671 12.336C17.6671 14.1493 17.1871 15.5467 16.2271 16.528C15.2671 17.5093 13.8965 18 12.1151 18H8.24313ZM10.3231 16.192H12.0191C13.2031 16.192 14.0831 15.872 14.6591 15.232C15.2351 14.592 15.5231 13.6267 15.5231 12.336C15.5231 11.024 15.2351 10.048 14.6591 9.408C14.0831 8.768 13.2031 8.448 12.0191 8.448H10.3231V16.192Z"
                        fill="#364153"
                      />
                    </svg>

                    <span className="px-2 py-1 text-gray-500 text-xs rounded">
                      Digicademic
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Introduction to Product Management
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Direct Lesson: User Journey Design Canvas Course
                  </p>

                  <span className="px-2 py-2 bg-gray-100 text-gray-700 text-xs rounded-full">
                    Course
                  </span>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full w-12"></div>
                    </div>
                    <span className="text-sm text-gray-500">48%</span>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      50 min
                    </span>
                  </div>

                  <button className="w-full bg-blue-900 mt-4 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Resume course
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended for you */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Recommended for you
            </h3>
            <div className="lg:grid lg:grid-cols-3 gap-4 space-y-6">
              <div className="bg-white lg:w-fit w-full rounded-xl shadow-sm border text-center">
                <TagImage />

                <div className="flex p-3 items-center gap-2 mb-1">
                  <svg
                    width="24"
                    height="17"
                    viewBox="0 0 24 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="24" height="24" rx="12" fill="#F0F0F1" />
                    <path
                      d="M11.584 18.256C10.6667 18.256 9.86133 18.08 9.168 17.728C8.48533 17.376 7.95733 16.88 7.584 16.24C7.22133 15.5893 7.04 14.8213 7.04 13.936V6.624H9.12V13.936C9.12 14.736 9.33333 15.3547 9.76 15.792C10.1867 16.2293 10.7947 16.448 11.584 16.448C12.3733 16.448 12.9813 16.2293 13.408 15.792C13.8453 15.3547 14.064 14.736 14.064 13.936V6.624H16.144V13.936C16.144 14.8213 15.9573 15.5893 15.584 16.24C15.2107 16.88 14.6827 17.376 14 17.728C13.328 18.08 12.5227 18.256 11.584 18.256Z"
                      fill="#364153"
                    />
                  </svg>

                  <span className="px-2 py-1 text-gray-500 text-xs rounded">
                    University of Lagos
                  </span>
                </div>
              </div>

              <div className="bg-white  rounded-xl lg:w-fit w-full shadow-sm border text-center">
                <TechIcon />
                <div className="flex p-3 items-center gap-2 mb-1">
                  <svg
                    width="24"
                    height="17"
                    viewBox="0 0 24 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="24" height="24" rx="12" fill="#F0F0F1" />
                    <path
                      d="M11.584 18.256C10.6667 18.256 9.86133 18.08 9.168 17.728C8.48533 17.376 7.95733 16.88 7.584 16.24C7.22133 15.5893 7.04 14.8213 7.04 13.936V6.624H9.12V13.936C9.12 14.736 9.33333 15.3547 9.76 15.792C10.1867 16.2293 10.7947 16.448 11.584 16.448C12.3733 16.448 12.9813 16.2293 13.408 15.792C13.8453 15.3547 14.064 14.736 14.064 13.936V6.624H16.144V13.936C16.144 14.8213 15.9573 15.5893 15.584 16.24C15.2107 16.88 14.6827 17.376 14 17.728C13.328 18.08 12.5227 18.256 11.584 18.256Z"
                      fill="#364153"
                    />
                  </svg>

                  <span className="px-2 py-1 text-gray-500 text-xs rounded">
                    Tech4Africa
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-3 lg:w-fit w-full shadow-sm border text-center">
                <SpotIcon />
                <div className="flex p-3 items-center gap-2 mb-1">
                  <svg
                    width="24"
                    height="17"
                    viewBox="0 0 24 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="24" height="24" rx="12" fill="#F0F0F1" />
                    <path
                      d="M11.584 18.256C10.6667 18.256 9.86133 18.08 9.168 17.728C8.48533 17.376 7.95733 16.88 7.584 16.24C7.22133 15.5893 7.04 14.8213 7.04 13.936V6.624H9.12V13.936C9.12 14.736 9.33333 15.3547 9.76 15.792C10.1867 16.2293 10.7947 16.448 11.584 16.448C12.3733 16.448 12.9813 16.2293 13.408 15.792C13.8453 15.3547 14.064 14.736 14.064 13.936V6.624H16.144V13.936C16.144 14.8213 15.9573 15.5893 15.584 16.24C15.2107 16.88 14.6827 17.376 14 17.728C13.328 18.08 12.5227 18.256 11.584 18.256Z"
                      fill="#364153"
                    />
                  </svg>

                  <span className="px-2 py-1 text-gray-500 text-xs rounded">
                    Surfspot
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Explore Digicademic</h1>

            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Courses</h2>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  onClick={() => console.log("Filter by Degrees")}
                >
                  Degrees
                </button>
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition"
                  onClick={() => console.log("Filter by Certifications")}
                >
                  Certifications
                </button>
                <Link
                  to="/courses"
                  className="flex items-center text-blue-600 hover:underline ml-auto"
                >
                  View all →
                </Link>
              </div>

              <div className="border-t border-gray-200 my-4"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course.id} {...course} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className=" space-y-6 lg:col-span-2">
          {/* Learning Insights */}
          <div className="bg-[#F8FAFC] rounded-xl p-6 shadow-sm border">
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 12C7.71667 12 7.47917 12.0958 7.2875 12.2875C7.09583 12.4792 7 12.7167 7 13V16C7 16.2833 7.09583 16.5208 7.2875 16.7125C7.47917 16.9042 7.71667 17 8 17C8.28333 17 8.52083 16.9042 8.7125 16.7125C8.90417 16.5208 9 16.2833 9 16V13C9 12.7167 8.90417 12.4792 8.7125 12.2875C8.52083 12.0958 8.28333 12 8 12ZM16 7C15.7167 7 15.4792 7.09583 15.2875 7.2875C15.0958 7.47917 15 7.71667 15 8V16C15 16.2833 15.0958 16.5208 15.2875 16.7125C15.4792 16.9042 15.7167 17 16 17C16.2833 17 16.5208 16.9042 16.7125 16.7125C16.9042 16.5208 17 16.2833 17 16V8C17 7.71667 16.9042 7.47917 16.7125 7.2875C16.5208 7.09583 16.2833 7 16 7ZM12 14C11.7167 14 11.4792 14.0958 11.2875 14.2875C11.0958 14.4792 11 14.7167 11 15V16C11 16.2833 11.0958 16.5208 11.2875 16.7125C11.4792 16.9042 11.7167 17 12 17C12.2833 17 12.5208 16.9042 12.7125 16.7125C12.9042 16.5208 13 16.2833 13 16V15C13 14.7167 12.9042 14.4792 12.7125 14.2875C12.5208 14.0958 12.2833 14 12 14ZM5 21C4.45 21 3.97917 20.8042 3.5875 20.4125C3.19583 20.0208 3 19.55 3 19V5C3 4.45 3.19583 3.97917 3.5875 3.5875C3.97917 3.19583 4.45 3 5 3H19C19.55 3 20.0208 3.19583 20.4125 3.5875C20.8042 3.97917 21 4.45 21 5V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H5ZM5 19H19V5H5V19ZM12 12C12.2833 12 12.5208 11.9042 12.7125 11.7125C12.9042 11.5208 13 11.2833 13 11C13 10.7167 12.9042 10.4792 12.7125 10.2875C12.5208 10.0958 12.2833 10 12 10C11.7167 10 11.4792 10.0958 11.2875 10.2875C11.0958 10.4792 11 10.7167 11 11C11 11.2833 11.0958 11.5208 11.2875 11.7125C11.4792 11.9042 11.7167 12 12 12Z"
                  fill="#262626"
                />
              </svg>

              <h3 className="font-semibold text-gray-900">Learning insights</h3>
            </div>

            <div className="bg-white p-3 border">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <section className="flex gap-3">
                    <FireIcon />
                    <h1 className="text-sm gap-2 text-gray-800 font-semibold">
                      Learning streak
                      <span className="text-[#4A5565] block text-xs">
                        Keep it going!
                      </span>
                    </h1>
                  </section>

                  <span className="text-[20px] font-bold text-[#FF8904]">
                    20
                  </span>
                </div>
              </div>

              {/* Week Progress */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  {days.map((day, index) => (
                    <div key={day} className="text-center">
                      {index < 4 ? <DoneIcon /> : <BlankIcon />}
                      <div className="text-xs text-gray-500 mt-2">{day}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border mt-3 pt-4 bg-white p-3">
              <h4 className="font-semibold text-[14px] text-black mb-3">
                This Week's Activity
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="40" height="40" rx="20" fill="#E6F0FD" />
                      <path
                        d="M20.8999 19.2504V14.9004C20.8999 14.6454 20.8142 14.4316 20.6427 14.2591C20.4712 14.0866 20.2587 14.0004 20.0052 14.0004C19.7517 14.0004 19.5374 14.0866 19.3624 14.2591C19.1874 14.4316 19.0999 14.6454 19.0999 14.9004V19.6254C19.0999 19.7587 19.1249 19.8796 19.1749 19.9879C19.2249 20.0962 19.2916 20.1921 19.3749 20.2754L22.7212 23.6216C22.907 23.8075 23.1207 23.8962 23.3624 23.8879C23.6041 23.8796 23.8166 23.7837 23.9999 23.6004C24.1832 23.4171 24.2749 23.2046 24.2749 22.9629C24.2749 22.7212 24.1804 22.5066 23.9914 22.3191L20.8999 19.2504ZM19.9999 29.6004C18.6769 29.6004 17.4337 29.3504 16.2702 28.8504C15.1067 28.3504 14.0874 27.6629 13.2124 26.7879C12.3374 25.9129 11.6499 24.8924 11.1499 23.7264C10.6499 22.5604 10.3999 21.3146 10.3999 19.9889C10.3999 18.6632 10.6499 17.4171 11.1499 16.2504C11.6499 15.0837 12.3374 14.0671 13.2124 13.2004C14.0874 12.3337 15.1079 11.6504 16.2739 11.1504C17.4399 10.6504 18.6857 10.4004 20.0114 10.4004C21.3371 10.4004 22.5833 10.6524 23.7502 11.1564C24.9168 11.6604 25.9317 12.3444 26.7949 13.2084C27.6579 14.0724 28.3412 15.0884 28.8447 16.2564C29.3482 17.4244 29.5999 18.6724 29.5999 20.0004C29.5999 21.3234 29.3499 22.5666 28.8499 23.7301C28.3499 24.8936 27.6666 25.9129 26.7999 26.7879C25.9332 27.6629 24.9155 28.3504 23.7467 28.8504C22.5778 29.3504 21.3289 29.6004 19.9999 29.6004ZM20.0119 27.8004C22.1697 27.8004 24.0072 27.0379 25.5244 25.5129C27.0414 23.9879 27.7999 22.1464 27.7999 19.9884C27.7999 17.8306 27.0414 15.9931 25.5244 14.4759C24.0072 12.9589 22.1697 12.2004 20.0119 12.2004C17.8539 12.2004 16.0124 12.9589 14.4874 14.4759C12.9624 15.9931 12.1999 17.8306 12.1999 19.9884C12.1999 22.1464 12.9624 23.9879 14.4874 25.5129C16.0124 27.0379 17.8539 27.8004 20.0119 27.8004Z"
                        fill="#2B7FFF"
                      />
                    </svg>

                    <span className="text-sm text-gray-600">Learning time</span>
                  </div>
                  <span className="font-semibold">8h 45m</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="40" height="40" rx="20" fill="#DCFCE7" />
                      <path
                        d="M18.7249 21.0504L17.2249 19.5754C17.0416 19.3921 16.8332 19.3004 16.5999 19.3004C16.3666 19.3004 16.1582 19.3921 15.9749 19.5754C15.7916 19.7587 15.6999 19.9712 15.6999 20.2129C15.6999 20.4546 15.7916 20.6671 15.9749 20.8504L18.0999 22.9754C18.2832 23.1587 18.4916 23.2504 18.7249 23.2504C18.9582 23.2504 19.1666 23.1587 19.3499 22.9754L24.0249 18.3004C24.2082 18.1171 24.2999 17.9046 24.2999 17.6629C24.2999 17.4212 24.2082 17.2087 24.0249 17.0254C23.8416 16.8421 23.6332 16.7504 23.3999 16.7504C23.1666 16.7504 22.9582 16.8421 22.7749 17.0254L18.7249 21.0504ZM19.9999 29.6004C18.6832 29.6004 17.4416 29.3504 16.2749 28.8504C15.1082 28.3504 14.0874 27.6629 13.2124 26.7879C12.3374 25.9129 11.6499 24.8921 11.1499 23.7254C10.6499 22.5587 10.3999 21.3171 10.3999 20.0004C10.3999 18.6671 10.6499 17.4212 11.1499 16.2629C11.6499 15.1046 12.3374 14.0879 13.2124 13.2129C14.0874 12.3379 15.1082 11.6504 16.2749 11.1504C17.4416 10.6504 18.6832 10.4004 19.9999 10.4004C21.3332 10.4004 22.5791 10.6504 23.7374 11.1504C24.8957 11.6504 25.9124 12.3379 26.7874 13.2129C27.6624 14.0879 28.3499 15.1046 28.8499 16.2629C29.3499 17.4212 29.5999 18.6671 29.5999 20.0004C29.5999 21.3171 29.3499 22.5587 28.8499 23.7254C28.3499 24.8921 27.6624 25.9129 26.7874 26.7879C25.9124 27.6629 24.8957 28.3504 23.7374 28.8504C22.5791 29.3504 21.3332 29.6004 19.9999 29.6004ZM19.9999 27.8004C22.1666 27.8004 24.0082 27.0421 25.5249 25.5254C27.0416 24.0087 27.7999 22.1671 27.7999 20.0004C27.7999 17.8337 27.0416 15.9921 25.5249 14.4754C24.0082 12.9587 22.1666 12.2004 19.9999 12.2004C17.8332 12.2004 15.9916 12.9587 14.4749 14.4754C12.9582 15.9921 12.1999 17.8337 12.1999 20.0004C12.1999 22.1671 12.9582 24.0087 14.4749 25.5254C15.9916 27.0421 17.8332 27.8004 19.9999 27.8004Z"
                        fill="#00C951"
                      />
                    </svg>

                    <span className="text-sm text-gray-600">Completed</span>
                  </div>
                  <span className="font-semibold">20</span>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Schedule */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-gray-600" />
              <h3 className="font-semibold text-base text-[#262626]">
                Upcoming schedule
              </h3>
            </div>

            <div className="space-y-3 p-3 bg-[#F8FAFC] border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[]#262626">
                    Live discussion: Business models
                  </p>
                  <p className="text-sm text-gray-500">
                    Entrepreneurship course
                  </p>
                  <p className="text-sm bg-[#DCF6FD] rounded-[6px] text-center text-[#1E6381] font-medium mt-2">
                    02 PM
                  </p>
                </div>
                <button className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm hover:bg-blue-700 transition-colors">
                  Tomorrow
                </button>
              </div>
            </div>

            <div className="space-y-3 p-3 bg-[#F8FAFC] mt-3 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[]#262626">
                    Live discussion: models
                  </p>
                  <p className="text-sm text-gray-500">
                    Entrepreneurship course
                  </p>
                  <p className="text-sm bg-[#DCF6FD] rounded-[6px] text-center text-[#1E6381] font-medium mt-2">
                    02 PM
                  </p>
                </div>
                <button className="border text-gray-700 px-3 py-1 rounded-full text-s transition-colors">
                  Tomorrow
                </button>
              </div>
            </div>

            <div className="space-y-3 p-3 bg-[#F8FAFC] mt-3 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[]#262626">Live discussion</p>
                  <p className="text-sm text-gray-500">
                    Entrepreneurship course
                  </p>
                  <p className="text-sm bg-[#DCF6FD] rounded-[6px] text-center text-[#1E6381] font-medium mt-2">
                    02 PM
                  </p>
                </div>
                <button className="border text-gray-700 px-3 py-1 rounded-full text-s transition-colors">
                  Tomorrow
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learner;
