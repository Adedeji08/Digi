import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/header";
import SideImage from "../../../components/side-component";
import Input from "../../../components/input";
import { Controller, useForm } from "react-hook-form";
import { showToast } from "../../../components/toast";
import useRequest from "../../../components/hooks/use-req";
import Button from "../../../components/button";
import { ClockLoader } from "react-spinners";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const { handleSubmit, control } = useForm();
  const { loading, makeRequest } = useRequest("/auth/forgot-password", "POST");

  const handleForgotPassword = handleSubmit(async (formData) => {
    const user = {
      email: formData.email,
    };
    const [response] = await makeRequest(user);
    if (response.status) {
      showToast(response.message, true, {
        position: "top-right",
      });
      navigate("/reset-password");
    } else {
      showToast(response?.message || "Login failed", false, {
        position: "top-right",
      });
    }
  });

  //const handleGoogleSignUp = () => {
  // Handle Google sign up logic
  // console.log("Sign up with Google");
  //};

  return (
    <>
      <Header />
      <div className="flex lg:min-h-screen lg:mx-20 bg-white">
        {/* Left side - Image and community info */}
        <SideImage />

        {/* Right side - Sign up form */}
        <div className="w-full px-4 md:px-12 lg:-mt-60 mt-10 flex items-center">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-28 text-center">
              <h1 className="text-[24px] font-semibold text-[#1F2937]">
                Forgot Password
              </h1>
              <p className="text-[#4B5563] text-[14px] mt-1">
                Please provide your email address, and we will send you a link
                to recover your account.
              </p>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4 -mt-20">
              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Enter a valid email. E.g, example@gmail.com",
                  },
                }}
                render={({ field, fieldState }) => (
                  <Input
                    value={field.value}
                    placeholder="Enter your email"
                    className="w-full "
                    label="Email address"
                    error={fieldState?.error?.message}
                    onChange={field.onChange}
                  />
                )}
              />

              <div className="mt-10">
                <Button
                  size="lg"
                  variant="primary"
                  className="w-full"
                  type="submit"
                >
                  {loading ? (
                    <ClockLoader color="#ffffff" loading={loading} size={20} />
                  ) : (
                    "Continue"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
