import { useState } from "react";
import { Course, Module, Review } from "../../../../components/types";
import CourseHeader from "../../../../components/courses/learner/course-header";
import CourseTabs from "../../../../components/courses/learner/course-tab";
import CourseFeatures from "../../../../components/courses/learner/course-features";
import { Link } from "react-router-dom";

const ExploreCourses: React.FC = () => {
  const [modules, setModules] = useState<Module[]>([
    {
      id: "1",
      title: "1. Introduction to UX Design",
      lessonCount: 4,
      isExpanded: true,
      lessons: [
        {
          id: "1-1",
          title: "What is UX Design?",
          duration: "10 min",
          type: "video",
        },
        {
          id: "1-2",
          title: "The UX Design Process",
          duration: "15 min",
          type: "video",
        },
        {
          id: "1-3",
          title: "UX vs UI: Understanding the Difference",
          duration: "12 min",
          type: "video",
        },
        {
          id: "1-4",
          title: "Introduction Quiz",
          duration: "10 min",
          type: "quiz",
        },
      ],
    },

    {
      id: "2",
      title: "2. User Research Fundamentals",
      lessonCount: 4,
      isExpanded: true,
      lessons: [
        {
          id: "1-1",
          title: "Research Methods Overview",
          duration: "10 min",
          type: "video",
        },
        {
          id: "1-2",
          title: "Conducting User Interviews",
          duration: "15 min",
          type: "video",
        },
        {
          id: "1-3",
          title: "Surveys and Questionnaires",
          duration: "12 min",
          type: "video",
        },
        {
          id: "1-4",
          title: "Analyzing Research Data",
          duration: "10 min",
          type: "video",
        },
        {
          id: "1-5",
          title: "Research Exercise",
          duration: "10 min",
          type: "video",
        },
      ],
    },

    {
      id: "3",
      title: "3. Creating User Personas",
      lessonCount: 4,
      isExpanded: true,
      lessons: [
        {
          id: "1-1",
          title: "What are User Personas?",
          duration: "10 min",
          type: "video",
        },
        {
          id: "1-2",
          title: "Gathering Persona Data",
          duration: "15 min",
          type: "video",
        },
        {
          id: "1-3",
          title: "Building Your First Persona",
          duration: "12 min",
          type: "video",
        },
        {
          id: "1-4",
          title: "Using Personas in Design",
          duration: "10 min",
          type: "video",
        },
        {
          id: "1-5",
          title: "Persona Creation Project",
          duration: "10 min",
          type: "video",
        },
      ],
    },
    // ... other modules
  ]);

  const course: Course = {
    id: "1",
    title: "UX Design Fundamentals",
    description:
      "Learn the fundamentals of UX design, from user research to creating personas. This course will teach you how to understand user needs and translate them into effective design solutions.",
    instructor: {
      name: "Sarah Johnson",
      title: "Senior UX Designer at DesignLab",
      avatar: "/api/placeholder/120/120",
      experience:
        "Sarah has over 10 years of experience in UX design, during which she has honed her skills in creating user-centered designs that enhance the overall user experience. She has collaborated with industry giants such as Google, Adobe, and Microsoft, where she played a pivotal role in various high-profile projects. Her expertise spans across multiple platforms, including web and mobile applications, and she is known for her ability to merge functionality with aesthetic appeal. Sarah is passionate about understanding user needs and behaviors, which drives her to conduct thorough research and usability testing to inform her design decisions. Her portfolio showcases a diverse range of projects, reflecting her adaptability and innovative approach in the ever-evolving field of UX design.",
    },
    rating: 4.5,
    reviewCount: 234,
    duration: "About 6 weeks to complete",
    lessons: 15,
    level: "Advanced",
    language: "English",
    lastUpdated: "Apr 20, 2025",
    topics: [
      "User Research",
      "Personas",
      "Accessibility",
      "Usability",
      "Wireframing",
      "Prototyping",
      "WCAG",
    ],
    features: [
      "24 hours on-demand video",
      "Access to discussion forums",
      "Practical exercises and quizzes",
      "Certificate of completion",
      "Lifetime access",
    ],
  };

  const reviews: Review[] = [
    // ... reviews data
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link to="/courses" className="flex gap-4">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.8248 12.9998L12.7248 17.8998C12.9248 18.0998 13.0206 18.3331 13.0123 18.5998C13.004 18.8665 12.8998 19.0998 12.6998 19.2998C12.4998 19.4831 12.2665 19.579 11.9998 19.5873C11.7331 19.5956 11.4998 19.4998 11.2998 19.2998L4.6998 12.6998C4.5998 12.5998 4.52897 12.4915 4.4873 12.3748C4.44564 12.2581 4.4248 12.1331 4.4248 11.9998C4.4248 11.8665 4.44564 11.7415 4.4873 11.6248C4.52897 11.5081 4.5998 11.3998 4.6998 11.2998L11.2998 4.6998C11.4831 4.51647 11.7123 4.4248 11.9873 4.4248C12.2623 4.4248 12.4998 4.51647 12.6998 4.6998C12.8998 4.8998 12.9998 5.1373 12.9998 5.4123C12.9998 5.6873 12.8998 5.9248 12.6998 6.1248L7.8248 10.9998H18.9998C19.2831 10.9998 19.5206 11.0956 19.7123 11.2873C19.904 11.479 19.9998 11.7165 19.9998 11.9998C19.9998 12.2831 19.904 12.5206 19.7123 12.7123C19.5206 12.904 19.2831 12.9998 18.9998 12.9998H7.8248Z"
              fill="#737373"
            />
          </svg>
          Back to Courses
        </Link>
        <div className="flex flex-col lg:flex-row gap-6 mt-3">
          {/* Main Content */}
          <div className="">
            <CourseHeader course={course} />
            <CourseTabs
              course={course}
              modules={modules}
              setModules={setModules}
              reviews={reviews}
            />
          </div>

          {/* Sidebar */}
          {/* <div className="lg:w-1/3">
            <CourseFeatures features={course.features} />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ExploreCourses;
