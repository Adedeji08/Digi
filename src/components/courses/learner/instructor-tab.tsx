import { Sarah } from "../../../assets/icons";
import { Course } from "../../types";

interface InstructorTabProps {
  course: Course;
}

const InstructorTab: React.FC<InstructorTabProps> = ({ course }) => (
  <div className="space-y-6">
    <h3 className="text-xl font-semibold">Meet your course instructor</h3>
    <div className="flex gap-6">
      <Sarah />
      <div className="flex-1">
        <h4 className="text-lg font-semibold text-gray-900">
          {course.instructor.name}
        </h4>
        <p className="text-gray-600 mb-3">{course.instructor.title}</p>
        <p className="text-gray-700 leading-relaxed">
          {course.instructor.experience}
        </p>
      </div>
    </div>
  </div>
);

export default InstructorTab;
