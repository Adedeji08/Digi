import React from "react";
import FeaturesGrid from "./cards/feature-grid";

const FeatureSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#F8FAFC]  md:px-6 lg:px-[5rem]">
      <div className=" mx-auto px-4">
        <h1 className="text-[30px] md:text-3xl text-center font-semibold mb-4">
          Why Choo<span className="border-b-[3px] border-[#00A63E]">se Dig</span>icademic? 
           
        </h1>
        <p className="text-center text-base text-[#4A5565] mb-12 max-w-2xl mx-auto">
          Our platform makes learning accessible, engaging, and effective for
          students across Africa.
        </p>
        <FeaturesGrid />
      </div>
    </section>
  );
};

export default FeatureSection;
