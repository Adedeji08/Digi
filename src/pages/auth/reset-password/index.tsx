import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../../../components/header";
import SideImage from "../../../components/side-component";
import Input from "../../../components/input";
import { Controller, useForm } from "react-hook-form";
import { showToast } from "../../../components/toast";
import useRequest from "../../../components/hooks/use-req";
import Button from "../../../components/button";
import { CloseEye, OpenEye } from "../../../assets/icons";
import PasswordCriteria from "../password-criteria";
import { ClockLoader } from "react-spinners";

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { handleSubmit, control, watch } = useForm();

  const [viewPassword, setViewPassword] = useState(false);
  const [confirmViewPassword, setConfirmViewPassword] = useState(false);
  const password = watch("newPassword");

  const handleShowPassword = () => setViewPassword((prev) => !prev);
  const handleConfirmShowPassword = () =>
    setConfirmViewPassword((prev) => !prev);
  const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };
  const navigate = useNavigate();

  const { loading, makeRequest } = useRequest(`/auth/reset-password`, "POST", {
    Authorization: `Bearer ${token}`,
  });
  const handleResetPassword = handleSubmit(async (formData) => {
    const reset = {
      newPassword: formData.newPassword,
    };
    const [response] = await makeRequest(reset);
    if (response.status) {
      showToast(response.message, true, {
        position: "top-right",
      });
      navigate("/signin");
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
        <div className="w-full px-4 md:px-12 mt-10 lg:-mt-36 flex items-center">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-28 text-center">
              <h1 className="text-[24px] font-semibold text-[#1F2937]">
                Reset Password
              </h1>
              <p className="text-[#4B5563] text-[14px] mt-1">
                Update your password to regain access
              </p>
            </div>

            <form className="flex flex-col gap-4 md:gap-6 -mt-20" onSubmit={handleResetPassword}>
              {/* Password */}
              <div className="w-full">
                <Controller
                  name="newPassword"
                  control={control}
                  rules={{
                    required: "Password is required",
                  }}
                  render={({ field, fieldState }) => (
                    <div className="w-full relative">
                      <Input
                        label="New Password"
                        type={viewPassword ? "text" : "password"}
                        value={field.value}
                        className="w-full"
                        onChange={field.onChange}
                        autoComplete="off"
                      />
                      <button
                        onClick={handleShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        className="w-5 h-5 absolute top-1/2 right-2 transform -translate-y-1/2 mt-4"
                        type="button"
                      >
                        {!viewPassword ? <CloseEye /> : <OpenEye />}
                      </button>
                      {fieldState?.error && (
                        <p className="absolute bottom-[-18px] left-0 text-red-500 text-xs">
                          {fieldState.error.message}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>

              <PasswordCriteria password={password} />

              {/* Confirm Password */}
              <div className="w-full">
                <Controller
                  name="confirmPassword"
                  control={control}
                  rules={{
                    required: "Confirm password is required",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  }}
                  render={({ field, fieldState }) => (
                    <div className="w-full relative">
                      <Input
                        label="Confirm Password"
                        type={confirmViewPassword ? "text" : "password"}
                        value={field.value}
                        className="w-full"
                        onChange={field.onChange}
                        autoComplete="off"
                      />
                      <button
                        onClick={handleConfirmShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        className="w-5 h-5 absolute top-1/2 right-2 transform -translate-y-1/2 mt-4"
                        type="button"
                      >
                        {!confirmViewPassword ? <CloseEye /> : <OpenEye />}
                      </button>
                      {fieldState?.error && (
                        <p className="absolute bottom-[-18px] left-0 text-red-500 text-xs">
                          {fieldState.error.message}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>

              <Button
                size="lg"
                variant="primary"
                className="w-full mt-5"
                type="submit"
              >
                {loading ? (
                  <ClockLoader color="#ffffff" loading={loading} size={20} />
                ) : (
                  "Reset"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
