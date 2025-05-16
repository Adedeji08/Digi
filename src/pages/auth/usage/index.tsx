import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Indicator from "../../../components/indicator";
import Header from "../../../components/header";
import StepOne from "../../../components/usage/step-one";
import StepTwo from "../../../components/usage/step-two";
import StepThree from "../../../components/usage/step-three";
import StepFour from "../../../components/usage/step-four";

const Usage = () => {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState("forward");
  const [userRole, setUserRole] = useState(null);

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

  const handleSelectRole = (role: any) => {
    setUserRole(role);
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
      <main className="flex-grow  flex flex-col">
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
                    onNext={handleNextStep}
                    onBack={handlePrevStep}
                  />
                )}

                {step === 3 && (
                  <StepThree
                    userRole={userRole}
                    onNext={handleNextStep}
                    onBack={handlePrevStep}
                  />
                )}

                {step === 4 && (
                  <StepFour
                    userRole={userRole}
                    onBack={handlePrevStep}
                    onFinish={() => console.log("Finished")}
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
