import React from "react";
import { useNavigate } from "react-router-dom";

const Indicator = ({
  step,
  setStep,
  userRole,
}: {
  step: number;
  setStep: (val: number) => void;
  userRole: "learner" | "educator";
}) => {
  const navigate = useNavigate();
  
  // Define steps based on user role
  const steps = userRole === "learner" 
    ? ["Role", "Goals", "Interests", "Education"]
    : ["Role", "Experience", "Content", "Audience"];

  return (
    <div className="overflow-x-auto md:mx-0 mx-4 flex justify-center mt-8">
      <div className="bg-[#B4F33F] w-full max-w-3xl h-[40px] rounded-md flex items-center justify-center">
        <div className="flex md:gap-8 items-center px-4">
          {steps.map((stepName, index) => {
            // Calculate step number (1-based index)
            const stepNumber = index + 1;
            // Determine step status
            const isCompleted = step > stepNumber;
            const isCurrent = step === stepNumber;
            const isPending = step < stepNumber;
            
            return (
              <React.Fragment key={stepNumber}>
                {/* Step circle */}
                <div
                  className={`w-6 h-6 rounded-full cursor-pointer flex items-center justify-center text-xs
                    ${
                      isCompleted
                        ? "bg-[#15803D] text-white" // Green for completed step
                        : isCurrent
                        ? "bg-[#1D4ED8] text-white" // Blue for current step
                        : "bg-[#94A3B8] text-white" // Gray for future step
                    }`}
                  onClick={() => {
                    if (isCompleted) setStep(stepNumber);
                  }}
                >
                  {isCompleted ? (
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 8 6"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.77486 4.575L7.01236 0.3375C7.11236 0.2375 7.22903 0.1875 7.36236 0.1875C7.49569 0.1875 7.61236 0.2375 7.71236 0.3375C7.81236 0.4375 7.86236 0.55625 7.86236 0.69375C7.86236 0.83125 7.81236 0.95 7.71236 1.05L3.12486 5.65C3.02486 5.75 2.90819 5.8 2.77486 5.8C2.64153 5.8 2.52486 5.75 2.42486 5.65L0.274859 3.5C0.174859 3.4 0.126943 3.28125 0.131109 3.14375C0.135276 3.00625 0.187359 2.8875 0.287359 2.7875C0.387359 2.6875 0.506109 2.6375 0.643609 2.6375C0.781109 2.6375 0.899859 2.6875 0.999859 2.7875L2.77486 4.575Z"
                        fill="white"
                      />
                    </svg>
                  ) : (
                    stepNumber
                  )}
                </div>
                {/* Step label */}
                <div
                  className={`text-xs ml-2 ${
                    index < steps.length - 1 ? "mr-4" : ""
                  } ${
                    isCompleted
                      ? "text-[#15803D] font-medium" // Green for completed step
                      : isCurrent
                      ? "text-[#1D4ED8] font-medium" // Blue for current step
                      : "text-[#64748B]" // Gray for future step
                  }`}
                >
                  {stepName}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Indicator;