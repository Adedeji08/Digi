import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/header";
import SideImage from "../../../components/side-component";
import Input from "../../../components/input";
import { Controller, useForm } from "react-hook-form";
import { showToast } from "../../../components/toast";
import useRequest from "../../../components/hooks/use-req";
import { CloseEye, OpenEye } from "../../../assets/icons";
import Button from "../../../components/button";
import { ClockLoader } from "react-spinners";

const SignUp: React.FC = () => {
  const [viewPassword, setViewPassword] = useState(false);
  const navigate = useNavigate();
  const { handleSubmit, control } = useForm();
  
  const { loading, makeRequest } = useRequest("/auth/register", "POST");

  const handleShowPassword = () => {
    setViewPassword((previousValue): boolean => !previousValue);
  };

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleSignup = handleSubmit(async (formData) => {
    const user = {
      email: formData.email,
      fullname: formData.fullname,
      password: formData.password,
    };
    const [response] = await makeRequest(user);
    if (response.status) {
      localStorage.setItem("token", response?.token);
      showToast(response.message, true, {
        position: "top-right",
      });
      navigate("/usage");
    } else {
      showToast(response?.error || "Sign Up failed", false, {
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
                Create your account
              </h1>
              <p className="text-[#4B5563] text-[14px] mt-1">
                Join Digicademic to start your learning journey
              </p>
            </div>

            <form onSubmit={handleSignup} className="space-y-4 -mt-20">
              <Controller
                name="fullname"
                control={control}
                rules={{
                  required: "Full name is required",
                }}
                render={({ field, fieldState }) => (
                  <Input
                    value={field.value}
                    placeholder="Enter your full name"
                    className="w-full "
                    label="Full name"
                    error={fieldState?.error?.message}
                    onChange={field.onChange}
                  />
                )}
              />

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
                  validate: (value) => {
                    if (value.length < 8) {
                      return "Password must be at least 8 characters";
                    }
                    if (!/[A-Z]/.test(value)) {
                      return "Password must include at least one uppercase letter";
                    }
                    if (!/[0-9]/.test(value)) {
                      return "Password must include at least one number";
                    }
                    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
                      return "Password must include at least one special character";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <div className="w-full relative">
                    <Input
                      label="Password"
                      type={viewPassword ? "text" : "password"}
                      value={field.value}
                      placeholder="Create a password"
                      className="w-full mb-10"
                      onChange={field.onChange}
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
                  href="/signin"
                  className="font-medium text-[#155DFC] hover:text-blue-500"
                >
                  Log in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
