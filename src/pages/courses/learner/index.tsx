import React, { useState } from "react";
import {
  ChevronDown,
  Filter,
  Star,
  Clock,
  Users,
  BarChart3,
} from "lucide-react";
import {
  Academy,
  Blockchain,
  Digital,
  Funda,
  Javascript,
  Machine,
  Respon,
  Surf,
} from "../../../assets/icons";
import { useNavigate } from "react-router-dom";

interface Course {
  id: string;
  title: string;
  provider: string;
  rating: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  students: number;
  thumbnail: any;
  category: string;
}

const courses: Course[] = [
  {
    id: "1",
    title: "UX Design Fundamentals",
    provider: "DesignLab",
    rating: 4.0,
    level: "Advanced",
    duration: "6 weeks",
    students: 0,
    thumbnail: <Funda />,
    category: "Design",
  },
  {
    id: "2",
    title: "Responsive Web Design",
    provider: "TechSkills",
    rating: 4.5,
    level: "Intermediate",
    duration: "12 weeks",
    students: 0,
    thumbnail: <Respon />,
    category: "Web Development",
  },
  {
    id: "3",
    title: "JavaScript Fundamentals",
    provider: "CodeAcademy",
    rating: 4.8,
    level: "Beginner",
    duration: "8 weeks",
    students: 0,
    thumbnail: <Javascript />,
    category: "Programming",
  },
  {
    id: "4",
    title: "Digital Marketing Essentials",
    provider: "BizSkill",
    rating: 4.6,
    level: "Beginner",
    duration: "6 weeks",
    students: 0,
    thumbnail: <Surf />,
    category: "Marketing",
  },
  {
    id: "5",
    title: "Data Psychology of UX: Designing for Human Behaviour",
    provider: "Centre for Digital Experience (CDX)",
    rating: 4.7,
    level: "Advanced",
    duration: "10 weeks",
    students: 0,
    thumbnail: <Digital />,
    category: "UX Design",
  },
  {
    id: "6",
    title: "Information Architecture for Seamless User Flows",
    provider: "FutureSkills Academy",
    rating: 4.4,
    level: "Intermediate",
    duration: "20 weeks",
    students: 0,
    thumbnail: <Academy />,
    category: "Information Architecture",
  },
  {
    id: "7",
    title: "Machine Learning Basics",
    provider: "AI Institute",
    rating: 4.5,
    level: "Intermediate",
    duration: "10 weeks",
    students: 0,
    thumbnail: <Machine />,
    category: "Machine Learning",
  },
  {
    id: "8",
    title: "Introduction to Blockchain Technology",
    provider: "CryptoSkills",
    rating: 4.3,
    level: "Beginner",
    duration: "8 weeks",
    students: 0,
    thumbnail: <Blockchain />,
    category: "Blockchain",
  },
];

const categories = [
  "All",
  "Business",
  "Computer Science",
  "Information Technology",
  "Data Science",
  "Arts and Humanities",
  "Language",
];

const CoursesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  function toDetails() {
    navigate("/explore");
  }
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "text-green-600 bg-green-50";
      case "Intermediate":
        return "text-blue-600 bg-blue-50";
      case "Advanced":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Courses</h1>
          <p className="text-gray-600">
            Discover a wide range of courses to enhance your skills and advance
            your career.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-[#EFF6FF] border border-[#1C398E] text-[#1C398E]"
                    : "bg-white text-[#525252] hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-8 text-sm">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
            <BarChart3 className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">Difficulty</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">Length</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">Status</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">Educator</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white cursor-pointer rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
              onClick={toDetails}
            >
              {/* Course Thumbnail */}
              <div className="aspect-video bg-gray-200 relative overflow-hidden">
                <div>{course?.thumbnail}</div>
                {/* Provider Badge */}
                <div className="absolute top-3 left-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-bold text-gray-700 shadow-sm">
                    {course.provider.charAt(0)}
                  </div>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-4">
                {/* Provider */}
                <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">
                  {course.provider}
                </p>

                {/* Title */}
                <h3 className="text-sm font-semibold text-gray-900 mb-3 line-clamp-2 leading-tight">
                  {course.title}
                </h3>

                {/* Stats Row */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    {renderStars(course.rating)}
                    <span className="ml-1">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(
                        course.level
                      )}`}
                    >
                      {course.level}
                    </span>
                    <span>{course.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
