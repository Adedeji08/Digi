import React, { useState } from "react";
import classNames from "classnames"; // optional, for cleaner class handling

const StepTwo = ({ userRole, userData, onUpdateData, onNext, onBack }: any) => {
  const [selectedGoals, setSelectedGoals] = useState(userData.goals || []);
  const [selectedExperience, setSelectedExperience] = useState(
    userData.experience || ""
  );
  const learnerOptions = [
    {
      key: "skill_up",
      title: "Skill up for my current job",
      desc: "Learn new skills to excel in your current role",
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="40" height="40" rx="20" fill="#EEF2FF" />
          <path
            d="M15.0998 19.35C15.3331 18.8833 15.5748 18.4333 15.8248 18C16.0748 17.5666 16.3498 17.1333 16.6498 16.7L15.2498 16.425L13.1498 18.525L15.0998 19.35ZM27.1498 12.475C25.9831 12.5083 24.7373 12.85 23.4123 13.5C22.0873 14.15 20.8831 15.0166 19.7998 16.1C19.0998 16.8 18.4748 17.55 17.9248 18.35C17.3748 19.15 16.9665 19.9 16.6998 20.6L19.5498 23.425C20.2498 23.1583 20.9998 22.75 21.7998 22.2C22.5998 21.65 23.3498 21.025 24.0498 20.325C25.1331 19.2416 25.9998 18.0416 26.6498 16.725C27.2998 15.4083 27.6415 14.1666 27.6748 13C27.6748 12.9333 27.6623 12.8666 27.6373 12.8C27.6123 12.7333 27.5748 12.675 27.5248 12.625C27.4748 12.575 27.4165 12.5375 27.3498 12.5125C27.2831 12.4875 27.2165 12.475 27.1498 12.475ZM21.6498 18.475C21.2665 18.0916 21.0748 17.6208 21.0748 17.0625C21.0748 16.5041 21.2665 16.0333 21.6498 15.65C22.0331 15.2666 22.5081 15.075 23.0748 15.075C23.6415 15.075 24.1165 15.2666 24.4998 15.65C24.8831 16.0333 25.0748 16.5041 25.0748 17.0625C25.0748 17.6208 24.8831 18.0916 24.4998 18.475C24.1165 18.8583 23.6415 19.05 23.0748 19.05C22.5081 19.05 22.0331 18.8583 21.6498 18.475ZM20.7998 25.025L21.6248 27L23.7248 24.9L23.4498 23.5C23.0165 23.8 22.5831 24.0708 22.1498 24.3125C21.7165 24.5541 21.2665 24.7916 20.7998 25.025ZM29.5748 11.675C29.7081 13.5083 29.4081 15.2958 28.6748 17.0375C27.9415 18.7791 26.7831 20.4416 25.1998 22.025L25.6998 24.5C25.7665 24.8333 25.7498 25.1583 25.6498 25.475C25.5498 25.7916 25.3831 26.0666 25.1498 26.3L21.9998 29.45C21.7498 29.7 21.4498 29.7958 21.0998 29.7375C20.7498 29.6791 20.5081 29.4833 20.3748 29.15L18.8498 25.575L14.5748 21.3L10.9998 19.775C10.6665 19.6416 10.4665 19.4 10.3998 19.05C10.3331 18.7 10.4248 18.4 10.6748 18.15L13.8248 15C14.0581 14.7666 14.3373 14.6 14.6623 14.5C14.9873 14.4 15.3165 14.3833 15.6498 14.45L18.1248 14.95C19.7081 13.3666 21.3706 12.2083 23.1123 11.475C24.854 10.7416 26.6415 10.4416 28.4748 10.575C28.6081 10.5916 28.7415 10.6291 28.8748 10.6875C29.0081 10.7458 29.1248 10.825 29.2248 10.925C29.3248 11.025 29.404 11.1416 29.4623 11.275C29.5206 11.4083 29.5581 11.5416 29.5748 11.675ZM11.9248 23.975C12.5081 23.3916 13.2206 23.0958 14.0623 23.0875C14.904 23.0791 15.6165 23.3666 16.1998 23.95C16.7831 24.5333 17.0706 25.2458 17.0623 26.0875C17.054 26.9291 16.7581 27.6416 16.1748 28.225C15.3748 29.025 14.429 29.5 13.3373 29.65C12.2456 29.8 11.1498 29.95 10.0498 30.1C10.1998 29 10.3498 27.9041 10.4998 26.8125C10.6498 25.7208 11.1248 24.775 11.9248 23.975ZM13.3498 25.375C13.0665 25.6583 12.8706 26 12.7623 26.4C12.654 26.8 12.5665 27.2083 12.4998 27.625C12.9165 27.5583 13.3248 27.475 13.7248 27.375C14.1248 27.275 14.4665 27.0833 14.7498 26.8C14.9498 26.6 15.0581 26.3583 15.0748 26.075C15.0915 25.7916 14.9998 25.55 14.7998 25.35C14.5998 25.15 14.3581 25.0541 14.0748 25.0625C13.7915 25.0708 13.5498 25.175 13.3498 25.375Z"
            fill="#615FFF"
          />
        </svg>
      ),
    },
    {
      key: "switch_career",
      title: "Switch to a new career",
      desc: "Switch to a new career",
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="40" height="40" rx="20" fill="#EEF2FF" />
          <path
            d="M23 28C22.7167 28 22.4792 27.9042 22.2875 27.7125C22.0958 27.5208 22 27.2833 22 27C22 26.7167 22.0958 26.4792 22.2875 26.2875C22.4792 26.0958 22.7167 26 23 26H24.6L22.125 23.525C21.925 23.325 21.8292 23.0875 21.8375 22.8125C21.8458 22.5375 21.95 22.3 22.15 22.1C22.35 21.9 22.5875 21.8 22.8625 21.8C23.1375 21.8 23.375 21.9 23.575 22.1L26 24.55V23C26 22.7167 26.0958 22.4792 26.2875 22.2875C26.4792 22.0958 26.7167 22 27 22C27.2833 22 27.5208 22.0958 27.7125 22.2875C27.9042 22.4792 28 22.7167 28 23V27C28 27.2833 27.9042 27.5208 27.7125 27.7125C27.5208 27.9042 27.2833 28 27 28H23ZM12.3 27.7C12.1167 27.5167 12.025 27.2833 12.025 27C12.025 26.7167 12.1167 26.4833 12.3 26.3L24.6 14H23C22.7167 14 22.4792 13.9042 22.2875 13.7125C22.0958 13.5208 22 13.2833 22 13C22 12.7167 22.0958 12.4792 22.2875 12.2875C22.4792 12.0958 22.7167 12 23 12H27C27.2833 12 27.5208 12.0958 27.7125 12.2875C27.9042 12.4792 28 12.7167 28 13V17C28 17.2833 27.9042 17.5208 27.7125 17.7125C27.5208 17.9042 27.2833 18 27 18C26.7167 18 26.4792 17.9042 26.2875 17.7125C26.0958 17.5208 26 17.2833 26 17V15.4L13.7 27.7C13.5167 27.8833 13.2833 27.975 13 27.975C12.7167 27.975 12.4833 27.8833 12.3 27.7ZM12.275 13.7C12.0917 13.5167 12 13.2833 12 13C12 12.7167 12.0917 12.4833 12.275 12.3C12.4583 12.1167 12.6875 12.025 12.9625 12.025C13.2375 12.025 13.475 12.1167 13.675 12.3L17.875 16.475C18.0583 16.6583 18.1542 16.8875 18.1625 17.1625C18.1708 17.4375 18.075 17.675 17.875 17.875C17.6917 18.0583 17.4583 18.15 17.175 18.15C16.8917 18.15 16.6583 18.0583 16.475 17.875L12.275 13.7Z"
            fill="#615FFF"
          />
        </svg>
      ),
    },
    {
      key: "start_business",
      title: "Start my own business",
      desc: "Learn entrepreneurship and business fundamentals",
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="40" height="40" rx="20" fill="#EEF2FF" />
          <path
            d="M12 29C11.45 29 10.9792 28.8042 10.5875 28.4125C10.1958 28.0208 10 27.55 10 27V16C10 15.45 10.1958 14.9792 10.5875 14.5875C10.9792 14.1958 11.45 14 12 14H16V12C16 11.45 16.1958 10.9792 16.5875 10.5875C16.9792 10.1958 17.45 10 18 10H22C22.55 10 23.0208 10.1958 23.4125 10.5875C23.8042 10.9792 24 11.45 24 12V14H28C28.55 14 29.0208 14.1958 29.4125 14.5875C29.8042 14.9792 30 15.45 30 16V27C30 27.55 29.8042 28.0208 29.4125 28.4125C29.0208 28.8042 28.55 29 28 29H12ZM12 27H28V16H12V27ZM18 14H22V12H18V14Z"
            fill="#615FFF"
          />
        </svg>
      ),
    },
    {
      key: "personal_growth",
      title: "Personal growth and exploration",
      desc: "Explore new interests and expand your knowledge",
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="40" height="40" rx="20" fill="#EEF2FF" />
          <path
            d="M20 29C19.7167 29 19.4792 28.9042 19.2875 28.7125C19.0958 28.5208 19 28.2833 19 28V21.025C17.9333 21.025 16.9083 20.8208 15.925 20.4125C14.9417 20.0042 14.075 19.425 13.325 18.675C12.575 17.925 12 17.0583 11.6 16.075C11.2 15.0917 11 14.0667 11 13V12C11 11.7167 11.0958 11.4792 11.2875 11.2875C11.4792 11.0958 11.7167 11 12 11H13C14.05 11 15.0667 11.2042 16.05 11.6125C17.0333 12.0208 17.9 12.6 18.65 13.35C19.1667 13.8667 19.5958 14.4333 19.9375 15.05C20.2792 15.6667 20.5417 16.325 20.725 17.025C20.8083 16.9083 20.9 16.7958 21 16.6875C21.1 16.5792 21.2083 16.4667 21.325 16.35C22.075 15.6 22.9417 15.0208 23.925 14.6125C24.9083 14.2042 25.9333 14 27 14H28C28.2833 14 28.5208 14.0958 28.7125 14.2875C28.9042 14.4792 29 14.7167 29 15V16C29 17.0667 28.7958 18.0917 28.3875 19.075C27.9792 20.0583 27.4 20.925 26.65 21.675C25.9 22.425 25.0375 23 24.0625 23.4C23.0875 23.8 22.0667 24 21 24V28C21 28.2833 20.9042 28.5208 20.7125 28.7125C20.5208 28.9042 20.2833 29 20 29ZM19 19C19 18.2 18.8458 17.4375 18.5375 16.7125C18.2292 15.9875 17.7917 15.3417 17.225 14.775C16.6583 14.2083 16.0125 13.7708 15.2875 13.4625C14.5625 13.1542 13.8 13 13 13C13 13.8 13.15 14.5667 13.45 15.3C13.75 16.0333 14.1833 16.6833 14.75 17.25C15.3167 17.8167 15.9667 18.25 16.7 18.55C17.4333 18.85 18.2 19 19 19ZM21 22C21.8 22 22.5625 21.85 23.2875 21.55C24.0125 21.25 24.6583 20.8167 25.225 20.25C25.7917 19.6833 26.2292 19.0333 26.5375 18.3C26.8458 17.5667 27 16.8 27 16C26.2 16 25.4333 16.1542 24.7 16.4625C23.9667 16.7708 23.3167 17.2083 22.75 17.775C22.1833 18.3417 21.75 18.9875 21.45 19.7125C21.15 20.4375 21 21.2 21 22Z"
            fill="#615FFF"
          />
        </svg>
      ),
    },
  ];

  const educatorOptions = [
    "In person, informally",
    "In person, professionally",
    "Online",
    "Other",
  ];

  const handleLearnerSelection = (value: string) => {
    setSelectedGoals((prev: any) => {
      if (prev.includes(value)) {
        return prev.filter((item: any) => item !== value);
      } else {
        return [...prev, value];
      }
    });
  };
  const handleEducatorSelection = (value: string) => {
    setSelectedExperience(value);
  };

  const isContinueDisabled =
    userRole === "learner" ? selectedGoals.length === 0 : !selectedExperience;

  const handleContinue = () => {
    if (userRole === "learner") {
      onUpdateData("goals", selectedGoals);
    } else {
      onUpdateData("experience", selectedExperience);
    }
    onNext();
  };

  console.log(userData, "userData");

  return (
    <div>
      <h1 className="text-[24px] text-[#1F2937] font-bold">
        {userRole === "learner"
          ? "What’s your primary learning goal?"
          : "What teaching have you done?"}
      </h1>
      <p className=" text-[14px] text-[#4B5563] mb-8">
        {userRole === "learner"
          ? "This helps us recommend the right courses and learning paths for you"
          : "This helps us understand your background and experience."}
      </p>

      <div className="grid gap-3 max-w-xl mx-auto mb-8">
        {userRole === "learner"
          ? learnerOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => handleLearnerSelection(option.key)}
                className={classNames(
                  "flex items-start gap-4 w-full px-4 py-3 border text-[#4A5565] text-[14px] rounded-[8px] text-left transition",
                  selectedGoals.includes(option.key) // Check if array includes this option
                    ? "border-blue-600 bg-[#EEF2FF]"
                    : "border-[#E2E8F0] hover:border-blue-500"
                )}
              >
                <div className="text-xl">{option.icon}</div>
                <div>
                  <div className="font-semibold">{option.title}</div>
                  <div className="text-sm text-gray-600">{option.desc}</div>
                </div>
              </button>
            ))
          : educatorOptions.map((label) => (
              <button
                key={label}
                onClick={() => handleEducatorSelection(label)}
                className={classNames(
                  "w-full px-4 py-3 border text-[#4A5565] text-[14px] rounded-[8px] text-left transition",
                  selectedGoals === label
                    ? "border-blue-600 bg-blue-50"
                    : "border-[#E2E8F0] hover:border-blue-500"
                )}
              >
                {label}
              </button>
            ))}
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={onBack}
          className="px-6 py-2 rounded-md border border-gray-300 hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={isContinueDisabled}
          className={`px-6 py-2 rounded-lg ${
            !isContinueDisabled
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default StepTwo;
