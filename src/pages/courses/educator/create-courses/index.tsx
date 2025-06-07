import React, { useState } from "react";
import { CourseData, CourseSection } from "../../../../components/types";
import { ChevronLeft } from "lucide-react";
import { CourseDetails } from "../../../../components/courses/educator/course-details";
import { CourseMedia } from "../../../../components/courses/educator/course-media";
import { CourseSections } from "../../../../components/courses/educator/course-section";
import { useNavigate } from "react-router-dom";

const CreateCourse: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<"details" | "sections">(
    "details"
  );
  const navigate = useNavigate();
  const [courseData, setCourseData] = useState<CourseData>({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    tags: "",
    learningOutcomes: [
      { id: "1", text: "" },
      { id: "2", text: "" },
      { id: "3", text: "" },
    ],
    sections: [{ id: "1", title: "Section 1: Introduction", items: [] }],
  });

  const [preCourseData, setPreCourseData] = useState<CourseData>({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    tags: "",
    learningOutcomes: [
      { id: "1", text: "" },
      { id: "2", text: "" },
      { id: "3", text: "" },
    ],
    sections: [{ id: "1", title: "Section 1: Introduction", items: [] }],
  });

  const [sections, setSections] = useState<CourseSection[]>([
    { id: "1", title: "Section 1: Introduction", items: [] },
  ]);

  const handleNext = () => {
    if (currentStep === "details") {
      setCurrentStep("sections");
    }
  };

  const handleBack = () => {
    if (currentStep === "sections") {
      setCurrentStep("details");
    } else {
      navigate("/courses");
    }
  };

  function handleSubmit () {
    navigate('/courses')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className=" mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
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
            </button>
            <h1 className="text-xl font-semibold text-gray-900">
              Create course
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-[#1447E6] border border-[#8EC5FF] rounded-lg transition-colors">
              Cancel
            </button>
            {currentStep === "details" ? (
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-[#1C398E] text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Next →
              </button>
            ) : (
              <button onClick={handleSubmit} className="px-4 py-2 bg-[#1C398E] text-white rounded-md hover:bg-blue-700 transition-colors">
                Publish
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-600 mb-8">
          Manage and create courses to share your knowledge
        </p>

        {/* Content */}
        {currentStep === "details" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <CourseDetails
                courseData={courseData}
                setCourseData={setCourseData}
                setPreCourseData={setPreCourseData}
                preCourseData={preCourseData}
              />
            </div>
            <div className="lg:col-span-1">
              <CourseMedia />
            </div>
          </div>
        ) : (
          <div className="max-w-4xl">
            <CourseSections sections={sections} setSections={setSections} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateCourse;
