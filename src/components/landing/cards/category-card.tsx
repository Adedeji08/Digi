import React from "react";

export interface CourseCardProps {
  title: string;
  instructor: string;
  image: React.ReactNode;
  icon: React.ReactNode;
  category: string;
  level: string;
  duration: string;
  rating?: number;
  badgeText?: string;
  badgeColor?: string;
}

const CategoryCard: React.FC<CourseCardProps> = ({
  title,
  instructor,
  image,
  icon,
  category,
  level,
  duration,
  rating = 4.5,
  badgeText,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative md:block flex justify-center">{image}</div>

      <div className="p-4">
        <div className="flex gap-3 items-center text-xs text-gray-500 mb-2">
          <span>{icon}</span>

          <span>{category}</span>
        </div>

        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center text-sm text-gray-600 mb-3">
          <span>By {instructor}</span>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center">
            <svg
              className="w-4 h-4 text-yellow-400 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{rating}</span>
          </div>

          <div className="flex items-center">
            <svg
              className="w-4 h-4 text-gray-400 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{duration}</span>
          </div>

          <div className="flex items-center">
            <svg
              className="w-4 h-4 text-gray-400 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>{level}</span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-3 mt-3">
          <span className="text-xs font-medium text-gray-600">
            {badgeText && badgeText.includes("Professional")
              ? "Professional Certificate"
              : "Course"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
