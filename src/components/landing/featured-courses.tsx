import React, { useState } from "react";
import CourseCard from "./cards/course-card";
import {
  BestSeller1,
  BestSeller2,
  BestSeller3,
  BestSeller4,
} from "../../assets/icons";
import Button from "./button";

const FeaturedCourses: React.FC = () => {
  const [activeTab, setActiveTab] = useState("all");

  const courses = [
    {
      id: 1,
      title: "Introduction to Web Development",
      instructor: "Maria Gabriel",
      image: <BestSeller1 />,
      category: "Technology",
      level: "Beginner",
      duration: "8 weeks",
      badgeText: "Bestseller",
      rating: 4.7,
    },
    {
      id: 2,
      title: "Data Science Fundamentals",
      instructor: "David Njuguna",
      image: <BestSeller2 />,
      category: "Data Science",
      level: "Intermediate",
      duration: "10 weeks",
      badgeText: "Bestseller",
      rating: 4.5,
    },
    {
      id: 3,
      title: "Mobile App Development with Flutter",
      instructor: "Amara Diallo",
      image: <BestSeller3 />,
      category: "Technology",
      level: "Intermediate",
      duration: "12 weeks",
      badgeText: "Bestseller",
      rating: 4.6,
    },
    {
      id: 4,
      title: "Digital Marketing Essentials",
      instructor: "Brian Kiprop",
      image: <BestSeller4 />,
      category: "Marketing",
      level: "Beginner",
      duration: "6 weeks",
      badgeText: "Bestseller",
      badgeColor: "bg-[#D1FAE5] text-[#059669]",
      rating: 4.8,
    },
  ];

  const tabs = [
    { id: "all", label: "All" },
    { id: "popular", label: "Popular" },
    { id: "new", label: "New" },
  ];

  return (
    <div className="py-16 bg-[#F8FAFC]  md:px-6 lg:px-[5rem]">
      <div className=" mx-auto px-4">

        <main className="md:flex justify-between">
        <div className="text-left">
          <h2 className="text-3xl font-semibold text-[#1E2939] mb-4 ">
            <span className="border-b-4 border-[#00A63E]">Feat</span>
            ured Courses
          </h2>
          <p className="text-base font-normal">
            Explore our most popular programs and get ready to elevate your
            skills
          </p>
        </div>

        <div className="flex justify-center md:mt-0 mt-8">
          <div className="inline-flex h-[48px] rounded-[8px] overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-6 text-sm font-medium ${
                  activeTab === tab.id
                    ? "bg-[#FFFFFF] text-[#1F2937]"
                    : "bg-[#EFF6FF] text-[#155DFC] hover:bg-blue-50"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        </main>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              instructor={course.instructor}
              image={course.image}
              category={course.category}
              level={course.level}
              duration={course.duration}
              badgeText={course.badgeText}
              badgeColor={course.badgeColor}
              rating={course.rating}
            />
          ))}
        </div>

        <div className="text-center mt-10">
            <Button
              variant="outline"
              className="w-full md:w-fit text-[#193CB8]"
              size="lg"
            >
              Explore courses
            </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCourses;
