import React from "react";
import { Star, Clock, ArrowRight, TrendingUp } from "lucide-react";
import { TagImage, TechIcon, SpotIcon } from "../../../assets/icons";

interface Course {
  id: string;
  title: string;
  instructor: string;
  organization: string;
  organizationInitial: string;
  rating: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  type: "Professional Certificate" | "Course";
  icon: React.ReactNode;
  bgGradient: string;
}

const CourseListing: React.FC = () => {
  const courses: Course[] = [
    {
      id: "1",
      title: "Introduction to HTML & CSS",
      instructor: "Dr. Ade Johnson",
      organization: "University of Lagos",
      organizationInitial: "U",
      rating: 4.6,
      level: "Beginner",
      duration: "6 weeks",
      type: "Professional Certificate",
      icon: <TagImage />,
      bgGradient: "from-purple-200 to-pink-100",
    },
    {
      id: "2",
      title: "Responsive Web Design",
      instructor: "Kwame Osei",
      organization: "Tech4Africa",
      organizationInitial: "T",
      rating: 4.9,
      level: "Intermediate",
      duration: "12 weeks",
      type: "Course",
      icon: <TechIcon />,
      bgGradient: "from-blue-100 to-cyan-50",
    },
    {
      id: "3",
      title: "Digital Marketing Essentials",
      instructor: "Amina Diallo",
      organization: "Surfspot",
      organizationInitial: "S",
      rating: 4.6,
      level: "Beginner",
      duration: "6 weeks",
      type: "Professional Certificate",
      icon: <SpotIcon />,
      bgGradient: "from-gray-800 to-gray-700",
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "text-green-600";
      case "Intermediate":
        return "text-orange-600";
      case "Advanced":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-lg font-bold text-gray-900">
          Your recent courses
        </h1>
        <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors">
          View all
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
          >
            {/* Course Image/Icon Section */}
            <div
              className={`flex items-center justify-center relative overflow-hidden`}
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                {course.icon}
              </div>
            </div>

            {/* Course Content */}
            <div className="p-3">
              {/* Organization */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-semibold text-gray-700">
                  {course.organizationInitial}
                </div>
                <span className="text-xs text-gray-600">
                  {course.organization}
                </span>
              </div>

              {/* Course Title */}
              <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {course.title}
              </h3>

              {/* Instructor */}
              <p className="text-gray-600 text-sm mb-4">{course.instructor}</p>

              {/* Rating and Level */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold tex-sm text-gray-900">
                    {course.rating}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  <span
                    className={`text-sm font-medium ${getLevelColor(
                      course.level
                    )}`}
                  >
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Duration */}
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{course.duration}</span>
              </div>

              {/* Course Type Badge */}
              <div className="mt-4">
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                  {course.type}
                </span>
              </div>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-blue-600 bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300 pointer-events-none"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseListing;
