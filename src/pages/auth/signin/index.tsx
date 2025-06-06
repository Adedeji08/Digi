import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../../components/header";
import SideImage from "../../../components/side-component";
import Input from "../../../components/input";
import { Controller, useForm } from "react-hook-form";
import { showToast } from "../../../components/toast";
import useRequest from "../../../components/hooks/use-req";
import { CloseEye, GoogleIcon, OpenEye } from "../../../assets/icons";
import Button from "../../../components/button";
import { ClockLoader } from "react-spinners";

const SignIn: React.FC = () => {
  const [viewPassword, setViewPassword] = useState(false);
  const navigate = useNavigate();
  const { handleSubmit, control } = useForm();
  const { loading, makeRequest } = useRequest("/auth/login", "POST");

  const handleShowPassword = () => {
    setViewPassword((previousValue): boolean => !previousValue);
  };

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleLogin = handleSubmit(async (formData) => {
    const user = {
      email: formData.email,
      password: formData.password,
    };
    const [response] = await makeRequest(user);
    if (response.status) {
      if (!response.userResponse?.is_admin_verified) {
        showToast(
          "Your account has not been verified by an admin. Contact your admin for access",
          false,
          {
            position: "top-right",
          }
        );
        return;
      }
      localStorage.setItem("token", response?.token);
       localStorage.setItem("role", response?.userResponse?.role);
      showToast(response.message || "Login successfully", true, {
        position: "top-right",
      });
      navigate("/dashboard");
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
      <div className="flex lg:min-h-screen lg:mx-20 bg-white mt-10">
        {/* Left side - Image and community info */}
        <SideImage />

        {/* Right side - Sign up form */}
        <div className="w-full px-4 md:px-12  flex items-center">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-28 text-center">
              <h1 className="text-[24px] font-semibold text-[#1F2937]">
                Welcome back
              </h1>
              <p className="text-[#4B5563] text-[14px] mt-1">
                Log in to your Digicademic account
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 -mt-20">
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

              <Controller
                name="password"
                control={control}
                rules={{
                  required: "Password is required",
                }}
                render={({ field, fieldState }) => (
                  <div className="w-full relative">
                    <Input
                      label="Password"
                      type={viewPassword ? "text" : "password"}
                      value={field.value}
                      placeholder="Enter your password"
                      className="w-full mt-4"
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

              <div className="flex justify-between mt-4">
                <Link
                  to={"/forgot-password"}
                  className="text-sm text-[#4F46E5]"
                >
                  Forgot password?
                </Link>
              </div>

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

            {/* <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#CBD5E1]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">or</span>
                </div>
              </div>

              <button className="w-full text-[14px] py-2 px-4 border border-[#8EC5FF] text-[#4B5563] rounded-md flex gap-3 items-center justify-center mt-5">
                <GoogleIcon />
                Continue with Google
              </button>
            </div> */}

            <div className="mt-8 text-center">
              <p className="text-[14px] text-[#4B5563]">
                Already have an account?{" "}
                <a
                  href="/signup"
                  className="font-medium text-[#155DFC] hover:text-blue-500"
                >
                  Sign Up
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
