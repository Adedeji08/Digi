import React from 'react';

interface FeatureCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4 text-3xl text-center">{icon}</div>
      <h3 className="text-[#1E2939] text-base font-semibold mb-2 text-left">{title}</h3>
      <p className="text-[#4A5565] text-left text-sm">{description}</p>
    </div>
  );
};

export default FeatureCard;