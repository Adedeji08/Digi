import React from "react";
import Button from "../button";

type CareerPathCardProps = {
  title: string;
  description: string;

  skills: string[];
  backgroundColor?: string;
};

const CareerPathCard: React.FC<CareerPathCardProps> = ({
  title,
  description,

  skills,
  backgroundColor = "bg-[#DCFCE7]",
}) => {
  return (
    <div className={`rounded-lg p-6 ${backgroundColor}`}>
      <div className="flex items-center mb-4">
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>

      <p className="text-gray-600 text-sm mb-6">{description}</p>

      <h4 className="font-medium text-sm mb-3">Skills you'll gain:</h4>

      <div className="flex flex-wrap gap-2 mb-6">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-white text-xs px-3 py-1 rounded-full text-gray-700"
          >
            {skill}
          </span>
        ))}
      </div>

      <Button variant="outline" className="w-full">
        View path
      </Button>
    </div>
  );
};

export default CareerPathCard;
