import React, { useState } from "react";
import { showToast } from "../toast";
import { Link, useNavigate } from "react-router-dom";

const Newsletter = () => {
  const [email, setEmail] = useState("");
const navigate = useNavigate();
  const handleEmailChange = (e: any) => {
    setEmail(e.target.value);
  };

    function handleRedirect() {
      showToast('Please login to preview courses', true, {
        position: "top-right",
      });
      navigate("/signin");
    }

  return (
    <div className="py-16 bg-[#F8FAFC] px-4  md:px-6 lg:px-[5rem] bg-newsletter-gradient">
      <div className=" mx-auto">
        {/* Left section */}
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to start your learning journey?
            </h2>
            <p className="text-white text-lg mb-8">
              Join thousands of students across Africa who are transforming
              their futures through Digicademic education.
            </p>
            <div className="flex flex-wrap gap-4 mb-8 lg:mb-0">
              <button className="bg-white text-green-600 hover:bg-green-50 font-medium py-2 px-6 rounded-md transition-colors" onClick={handleRedirect}>
                Join for free
              </button>
              <Link to={'/pricing'} className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-medium py-2 px-6 rounded-md transition-colors">
                View pricing
              </Link>
            </div>
          </div>

          {/* Right section */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                Subscribe to Digicademic updates
              </h3>
              <p className="text-white mb-6">
                Stay updated with the latest courses, educational resources, and
                opportunities from Digicademic.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter your email"
                  className="flex-grow py-3 px-4 outline-none rounded-md border-0 focus:ring-2 focus:ring-green-500"
                  required
                />
                <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-md transition-colors">
                  Subscribe
                </button>
              </div>

              <p className="text-white/70 text-sm">
                By subscribing, you agree to Digicademic's Terms of Service and
                Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
