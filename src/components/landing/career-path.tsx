import React, { useState } from "react";
import CareerPathCard from "./cards/career-path-card";
import Button from "./button";
import { showToast } from "../toast";
import { useNavigate } from "react-router-dom";

const CareerPaths: React.FC = () => {
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();
  const tabs = [
    { id: "all", label: "All" },
    { id: "web", label: "Web Development" },
    { id: "data", label: "Data Science" },
    { id: "business", label: "Business" },
    { id: "design", label: "Design" },
    { id: "marketing", label: "Marketing" },
    { id: "health", label: "Health" },
  ];

  const careerPaths = [
    {
      id: 1,
      title: "Web Developer",
      description: "Build responsive, user-friendly web applications",
      category: "web",
      backgroundColor: "bg-green-50",

      skills: ["HTML/CSS", "JavaScript", "React", "Node.js"],
    },
    {
      id: 2,
      title: "Digital Marketer",
      description:
        "Learn to analyze data, create conversions, and drive insights to grow business success",
      category: "marketing",
      backgroundColor: "bg-[#DBEAFE]",

      skills: ["SEO", "Email Marketing", "Content Marketing", "Analytics"],
    },
    {
      id: 3,
      title: "UX/UI Design",
      description:
        "Design intuitive user experiences and compelling interfaces",
      category: "design",
      backgroundColor: "bg-purple-50",

      skills: ["User Research", "Wireframing", "Figma", "Prototyping"],
    },
  ];

  // Filter career paths based on active tab
  const filteredPaths =
    activeTab === "all"
      ? careerPaths
      : careerPaths.filter((path) => path.category === activeTab);

  function handleRedirect() {
    showToast("Please login to preview courses", true, {
      position: "top-right",
    });
    navigate("/signin");
  }

  return (
    <div className="py-16 bg-white md:px-6 lg:px-[5rem]">
      <div className=" mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl text-center font-semibold text-[#1E2939] mb-4">
            Choose Your Career Path
          </h2>
          <p className="text-[#4A5565] text-center text-base ">
            Whether you're looking to start a new career or advance your current
            one, we have the right path for you
          </p>
        </div>

        <div className="mb-8 overflow-x-auto">
          <div className="inline-flex space-x-2 min-w-full md:min-w-0 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-4 py-2 text-sm rounded-full whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer" onClick={handleRedirect}>
          {filteredPaths.map((path) => (
            <CareerPathCard
              key={path.id}
              title={path.title}
              description={path.description}
              skills={path.skills}
              backgroundColor={path.backgroundColor}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            variant="outline"
            className="w-full md:w-fit text-[#193CB8]"
            size="lg"
            href="/signin"
          >
            Explore all Career paths
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CareerPaths;
