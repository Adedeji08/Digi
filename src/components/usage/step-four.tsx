// StepFour.tsx
import { useState } from "react";

const StepFour = ({ onNext, onBack, userRole }: any) => {
  const [educationLevel, setEducationLevel] = useState<string>("");
  const [audienceSize, setAudienceSize] = useState<string>("");

  const educationOptions = [
    "Less than high school diploma (or equivalent)",
    "High school diploma (or equivalent)",
    "Some college, but no degree",
    "Associate Degree (e.g., AA, AS)",
    "Bachelor's degree (e.g., BA, AB, BS)",
    "Master's degree (e.g., MA, MS, MEng, MEd, MBA)",
    "Professional school degree (e.g., MD, DDS, DVM, LLB, JD)",
    "Doctorate degree (e.g., PhD, EdD)",
  ];

  const audienceOptions = [
    "Not at the moment",
    "I have a small following",
    "I have a sizeable following",
  ];

  const canProceed =
    userRole === "learner" ? educationLevel !== "" : audienceSize !== "";

  return (
    <div className="w-[65%] mx-auto">
      <h1 className="text-[24px] text-[#1F2937] font-bold">
        {userRole === "learner"
          ? "What's your highest level of education?"
          : "Do you have an audience for your course?"}
      </h1>

      {userRole === "learner" ? (
        <>
          <p className=" text-[14px] text-[#4B5563] mb-8">
            This helps us recommend suitable courses and content for you
          </p>

          <div className="space-y-3 mb-8">
            {educationOptions.map((option) => (
              <button
                key={option}
                onClick={() => setEducationLevel(option)}
                className={`w-full p-3 text-[#4A5565] text-[14px] text-left rounded-md border ${
                  educationLevel === option
                    ? "bg-blue-100 border-blue-500"
                    : "border-gray-300 hover:bg-gray-50"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="text-center mb-6 text-gray-600">
            Knowing if you have an audience helps us support your course launch.
          </p>

          <div className="space-y-3 mb-8">
            {audienceOptions.map((option) => (
              <button
                key={option}
                onClick={() => setAudienceSize(option)}
                className={`w-full p-3 text-left rounded-md border ${
                  audienceSize === option
                    ? "bg-blue-100 border-blue-500"
                    : "border-gray-300 hover:bg-gray-50"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="flex justify-end gap-2 mt-8">
        <button
          onClick={onBack}
          className="px-6 py-2 rounded-md border border-gray-300 hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`px-6 py-2 rounded-md ${
            canProceed
              ? "bg-[#1C398E] text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {userRole === "learner" ? "Finish" : "Finish"}
        </button>
      </div>
    </div>
  );
};

export default StepFour;
