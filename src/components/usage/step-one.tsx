import React from "react";

const StepOne = ({ userRole, onSelectRole, onContinue }: any) => {
  return (
    <div>
      <h1 className="text-[24px] text-[#1F2937] font-bold">
        How will you use Digicademic?
      </h1>
      <p className=" text-[14px] text-[#4B5563] mb-8">
        Choose your role to personalize your experience
      </p>

      <div className="grid gap-4 mb-8">
        <button
          className={`p-4 border rounded-lg flex items-center ${
            userRole === "learner"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200"
          }`}
          onClick={() => onSelectRole("learner")}
        >
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
          </div>
          <div className="text-left">
            <h3 className="font-medium text-sm">I'm a Learner</h3>
            <p className=" text-gray-600 text-xs">I want to take courses and develop new skills</p>
          </div>
        </button>

        <button
          className={`p-4 border rounded-lg flex items-center ${
            userRole === "educator"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200"
          }`}
          onClick={() => onSelectRole("educator")}
        >
          <div className="flex-shrink-0 w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
            </svg>
          </div>
          <div className="text-left">
            <h3 className="font-medium text-sm">I'm an Educator</h3>
            <p className="text-xs text-gray-600">I want to create courses and teach others</p>
          </div>
        </button>
      </div>

      <div className="flex justify-end ">
        <button
          onClick={onContinue}
          disabled={!userRole}
          className={`px-6 py-2 rounded-md ${
            userRole
              ? "bg-[#1C398E] text-white hover:bg-blue-700"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default StepOne;
