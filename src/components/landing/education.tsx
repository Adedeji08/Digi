import React from "react";
import Button from "./button";
import { Mark, Teachers } from "../../assets/icons";
import { Link } from "react-router-dom";

const EducatorSection: React.FC = () => {
  const benefits = [
    {
      id: 1,
      text: "Access to ready-made curriculum aligned with African educational standards",
      icon: <Mark />,
    },
    {
      id: 2,
      text: "Tools to track student progress and identify areas for improvement on Digicademic",
      icon: <Mark />,
    },
    {
      id: 3,
      text: "Community of Digicademic educators sharing best practices and resources",
      icon: <Mark />,
    },
    {
      id: 4,
      text: "Professional development opportunities to enhance your teaching skills",
      icon: <Mark />,
    },
  ];

  return (
    <div className="bg-education-gradient py-16 md:px-6 lg:px-[5rem]">
      <div className="mx-auto px-4">
        <div className="flex flex-col justify-between md:flex-row items-center">
          <Teachers className="hidden md:block"/>

          <div className="w-full md:w-1/2 text-white">
            <h2 className="text-[30px] md:text-3xl font-bold mb-4">
              Empower your classroom with Digicademic
            </h2>
            <p className="mb-6 text-sm opacity-90">
              Join thousands of educators across Africa who are using
              Digicademic to enhance learning outcomes and engage students.
            </p>

            <div className="space-y-2 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit.id} className="flex text-[14px] items-start">
                  <div className="flex-shrink-0 mt-1">{benefit.icon}</div>
                  <p className="ml-3 opacity-90">{benefit.text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button className=" hover:bg-green-600 text-white" href="/signup">
                Join as an Educator
              </Button>
              <Link to={'/signin'} className="bg-[#FFFFFF] rounded-[6px] pt-2 px-4 border text-[#193CB8]">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducatorSection;
