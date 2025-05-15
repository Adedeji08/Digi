import React from "react";
import FeatureCard from "./feature-card";
import {
  Icon1,
  Icon2,
  Icon3,
  Icon4,
  Icon5,
  Icon6,
} from "../../../assets/icons";

const FeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: <Icon1 />,
      title: "Personalized Learning",
      description:
        "Adaptive courses that adjust to your learning pace and style for maximum effectiveness.",
    },
    {
      icon: <Icon2 />,
      title: "Flexible Schedule",
      description:
        "Learn at your own pace with 24/7 access to courses and materials from any device.",
    },
    {
      icon: <Icon3 />,
      title: "Expert Instructors",
      description:
        "Learn from industry professionals and academic experts from across Africa.",
    },
    {
      icon: <Icon4 />,
      title: "Offline Access",
      description:
        "Download courses and continue learning even without an internet connection.",
    },
    {
      icon: <Icon5 />,
      title: "Progress Tracking",
      description:
        "Monitor your learning journey with detailed analytics and achievement badges.",
    },
    {
      icon: <Icon6 />,
      title: "Certification",
      description:
        "Earn recognized certificates to showcase your skills to employers.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <FeatureCard
          key={index}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
        />
      ))}
    </div>
  );
};

export default FeaturesGrid;
