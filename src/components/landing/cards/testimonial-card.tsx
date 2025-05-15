import React from "react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  location?: string;
  rating: number;
  icon?: React.ReactNode;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  name,
  role,
  location,
  rating,
  icon,
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="flex text-yellow-400 mb-4">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < rating ? "text-yellow-400" : "text-gray-300"}
          >
            ★
          </span>
        ))}
      </div>
      <p className="text-gray-700 italic mb-6">"{quote}"</p>
      <div className="flex items-center">
        <div className="w-10 h-10 rounded-full mr-4">{icon}</div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-gray-600">
            {role}
            {location && `, ${location}`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
