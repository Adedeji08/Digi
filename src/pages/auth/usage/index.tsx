import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Indicator from "../../../components/indicator";
import Header from "../../../components/header";
import StepOne from "../../../components/usage/step-one";
import StepTwo from "../../../components/usage/step-two";
import StepThree from "../../../components/usage/step-three";
import StepFour from "../../../components/usage/step-four";
import { showToast } from "../../../components/toast";
import { useNavigate } from "react-router-dom";
import useRequest from "../../../components/hooks/use-req";

const Usage = () => {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState("forward");
  const [userRole, setUserRole] = useState(null);

  // State to collect all the required data
  const [userData, setUserData] = useState({
    role: "",
    // Learner fields
    goals: [],
    interests: [],
    education: "",
    // Educator fields
    experience: "",
    content: "",
    audience: "",
  });

  const navigate = useNavigate();
  const userToken = localStorage.getItem("token");
  const { makeRequest, loading } = useRequest("/auth/user-background", "POST", {
    Authorization: `Bearer ${userToken}`,
  });

  const handleNextStep = () => {
    setDirection("forward");
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    setDirection("backward");
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSetStep = (newStep: any) => {
    setDirection(newStep > step ? "forward" : "backward");
    setStep(newStep);
  };

  // Update user data handler
  const handleUpdateUserData = (key: any, value: any) => {
    setUserData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Handle final submission
  const handleUsage = async () => {
    let payload;

    if (userRole === "learner") {
      payload = {
        role: userData.role,
        goals: userData.goals,
        interests: userData.interests,
        education: userData.education,
      };
    } else {
      payload = {
        role: userData.role,
        experience: userData.experience,
        content: userData.content,
        audience: userData.audience,
      };
    }

    const [response] = await makeRequest(payload);

    if (response.status) {
      showToast(response.message, true, {
        position: "top-right",
      });
      navigate("/dashboard");
    } else {
      showToast(response?.message || "Setup failed", false, {
        position: "top-right",
      });
    }
  };

  const handleSelectRole = (role: any) => {
    setUserRole(role);
    handleUpdateUserData("role", role === "learner" ? "learner" : "educator");
  };

  const variants = {
    initial: (direction: any) => ({
      x: direction === "forward" ? 300 : -300,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: (direction: any) => ({
      x: direction === "forward" ? -300 : 300,
      opacity: 0,
      transition: { duration: 0.3 },
    }),
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {/* Indicator */}
        {userRole && (
          <Indicator step={step} setStep={handleSetStep} userRole={userRole} />
        )}

        {/* Step Content */}
        <div className="flex-grow mx-auto w-fit flex justify-center items-start mt-10">
          <div className="w-full max-w-screen-md px-4">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={step}
                custom={direction}
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="bg-white rounded-lg"
              >
                {step === 1 && (
                  <StepOne
                    userRole={userRole}
                    onSelectRole={handleSelectRole}
                    onContinue={handleNextStep}
                  />
                )}

                {step === 2 && (
                  <StepTwo
                    userRole={userRole}
                    userData={userData}
                    onUpdateData={handleUpdateUserData}
                    onNext={handleNextStep}
                    onBack={handlePrevStep}
                  />
                )}

                {step === 3 && (
                  <StepThree
                    userRole={userRole}
                    userData={userData}
                    onUpdateData={handleUpdateUserData}
                    onNext={handleNextStep}
                    onBack={handlePrevStep}
                  />
                )}

                {step === 4 && (
                  <StepFour
                    userRole={userRole}
                    userData={userData}
                    onUpdateData={handleUpdateUserData}
                    onBack={handlePrevStep}
                    onFinish={handleUsage}
                    loading={loading}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Usage;
