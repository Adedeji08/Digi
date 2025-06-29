import React from "react";
import Button from "./button";
import { Learners, StudentIcon } from "../../assets/icons";
import StatsCard from "./cards/stats-card";

const Hero: React.FC = () => {
  return (
    <div className="bg-hero-gradient py-12 md:py-20 md:px-6 lg:px-[5rem]">
      <div className=" mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-12 mb-10 lg:mb-0">
          <h1 className="text-4xl md:text-[48px] font-bold mb-4">
            <span className="text-[#193CB8]">Learn.</span>
            <span className="text-[#008236]">Grow.</span>
            <span className="text-[#4A4A68]">Transform.</span>
          </h1>

          <p className="text-gray-600 mb-8 text-lg">
            Access quality education tailored for Africans, delivered on
            Digicademic. Develop skills that matter in today's digital economy.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              variant="primary"
              href="/signin"
              className="w-full md:w-fit"
              size="lg"
            >
              Start learning for free
            </Button>
            <Button
              variant="outline"
              href="/signin"
              className="w-full md:w-fit text-[#193CB8]"
              size="lg"
            >
              Explore courses
            </Button>
          </div>

          <div className="mt-8">
            <div className="flex items-center">
              <Learners />
              <span className="ml-2 text-sm text-gray-600">
                Join over 25,000+ learners on Digicademic!
              </span>
            </div>
          </div>
        </div>

        <div className="hidden md:block w-full  rounded-full bg-blue-50 p-4">
          <StudentIcon />
        </div>
      </div>
      <StatsCard />
    </div>
  );
};

export default Hero;
