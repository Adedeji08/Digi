import React, { useState } from "react";
import { showToast } from "../../components/toast";
import { useNavigate } from "react-router-dom";

interface PricingPlan {
  type: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
}

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const navigate = useNavigate();

  const plans: PricingPlan[] = [
    {
      type: "Basic",
      name: "Free",
      price: "Free",
      description: "Perfect for beginners and casual learners",
      features: [
        "Access to free courses",
        "Basic learning analytics",
        "Community forum access",
        "Progress tracking",
      ],
      ctaText: "Get started for free",
    },
    {
      type: "Pro",
      name: billingCycle === "monthly" ? "$24" : "$19.20",
      price: billingCycle === "monthly" ? "/mo" : "/mo",
      description: "Enhanced learning experience with premium features",
      features: [
        "Everything in Basic plan",
        "Unlimited access to all courses",
        "Certificate of completion",
        "Priority support",
        "Offline downloads",
        "Custom learning paths",
        "Advanced analytics and reporting",
      ],
      ctaText: "Subscribe now",
      popular: true,
    },
    {
      type: "Enterprise",
      name: "Custom",
      price: "",
      description: "For organizations and large educational institutions",
      features: [
        "Everything in Pro plan",
        "LMS integration",
        "Custom branding options",
        "API access",
      ],
      ctaText: "Talk with our team",
    },
  ];

  function handleToggleBillingCycle() {
    setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly");
  }

  function handleRedirect() {
    showToast("Please sign up", true, {
      position: "top-right",
    });
    navigate("/signup");
  }

  return (
    <div className="mx-auto px-4 py-16 md:px-6 lg:px-[8rem]">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold text-[#1E2939] mb-2">
          Plans and Pricing
        </h2>
        <p className="text-[#4A5565] text-lg">
          Choose the perfect plan for your learning journey
        </p>
      </div>

      <div className="flex justify-center items-center mb-10">
        <span className="mr-4 text-[#222222] text-[16px] font-medium">
          Monthly
        </span>
        <button
          onClick={handleToggleBillingCycle}
          className={`w-16 h-8 rounded-full p-1 flex items-center ${
            billingCycle === "yearly" ? "bg-blue-600" : "bg-gray-300"
          }`}
        >
          <div
            className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform ${
              billingCycle === "yearly" ? "translate-x-8" : "translate-x-0"
            }`}
          />
        </button>
        <span className="ml-4 text-[#222222] text-[16px] font-medium">
          Yearly
        </span>
        {billingCycle === "yearly" && (
          <span className="ml-4 bg-[#615FFF] text-white text-xs font-semibold px-2 py-2 rounded">
            Save 20%
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="relative border border-[#DFE5F4] rounded-[16px] p-6 flex flex-col h-full"
          >
            {plan.popular && (
              <div className="absolute -top-3 right-6 bg-[#615FFF] text-white text-xs font-semibold py-1 px-3 rounded-full">
                Most Popular
              </div>
            )}
            <div className="mb-6">
              <h3 className="text-base font-semibold text-[#151515] mb-1">
                {plan.type}
              </h3>
              <div className="flex items-end">
                <span className="text-4xl text-[#151515] font-bold">
                  {plan.name}
                </span>
                <span className="text-gray-500 ml-1">{plan.price}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">{plan.description}</p>
            </div>

            <div className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex gap-2 items-start">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24C18.6274 24 24 18.6274 24 12Z"
                        fill="#4F7BEA"
                        fill-opacity="0.04"
                      />
                      <path
                        d="M10.2 14.45L7.05 11.3L6 12.35L10.2 16.55L17.7 9.05L16.65 8L10.2 14.45Z"
                        fill="#5845EE"
                      />
                    </svg>

                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                onClick={handleRedirect}
                className={`w-full py-3 px-4 rounded-md font-medium ${
                  plan.type === "Pro"
                    ? "bg-[#00A63E] hover:bg-green-600 text-white"
                    : "bg-[#FFFFFF] border border-[#DFE5F4] hover:bg-[#DFE5F4] text-[#151515"
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
