import { Play } from "lucide-react";
import { Course } from "../../types";
import StarRating from "./star-rating";
import { Johnson, Preview } from "../../../assets/icons";

interface CourseHeaderProps {
  course: Course;
}

const CourseHeader: React.FC<CourseHeaderProps> = ({ course }) => (
  <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="lg:w-1/2">
        <Preview />
      </div>

      <div className="lg:w-2/3">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {course.title}
        </h1>
        <p className="text-gray-600 mb-4">{course.description}</p>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Johnson />
            <div>
              <p className="font-medium text-gray-900">
                {course.instructor.name}
              </p>
              <p className="text-sm text-gray-600">{course.instructor.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <StarRating rating={course.rating} />
            <span className="text-sm text-gray-600 ml-1">
              ({course.reviewCount} reviews)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {course.topics.map((topic) => (
            <span
              key={topic}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {topic}
            </span>
          ))}
        </div>

        <button className="bg-blue-900 text-white px-6 py-3 text-[14px] rounded-lg font-medium hover:bg-blue-700 transition-colors">
          Start course for free
        </button>
      </div>
    </div>
  </div>
);

export default CourseHeader;
