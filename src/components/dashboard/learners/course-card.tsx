import React from "react";

 type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
 type CourseType = "Course" | "Professional Certificate" | "Degree";

export interface Course {
  id: number;
  providerLogo: string;
  providerName: string;
  title: string;
  instructor: string;
  rating: number;
  level: CourseLevel;
  duration: number | null;
  type: CourseType;
}

interface CourseCardProps extends Omit<Course, "id"> {}

const CourseCard: React.FC<CourseCardProps> = ({
  providerLogo,
  providerName,
  title,
  instructor,
  rating,
  level,
  duration,
  type,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-3">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
          <span className="font-semibold text-blue-600">{providerLogo}</span>
        </div>
        <span className="text-sm font-medium">{providerName}</span>
      </div>

      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-3">{instructor}</p>

      <div className="flex items-center mb-3">
        <span className="text-yellow-500 font-semibold mr-1">{rating}</span>
        <span className="text-green-600 text-xs mr-2">✔</span>
        <span className="text-gray-600 text-sm">{level}</span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-gray-600 text-sm">
          {duration} {duration && "months"}
        </span>
        <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium">
          {type}
        </span>
      </div>
    </div>
  );
};
export default CourseCard;
