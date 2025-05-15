import React from "react";
import TestimonialCard from "./cards/testimonial-card";
import {  Test1, Test2, Test3 } from "../../assets/icons";

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote:
        "This platform has transformed my teaching approach. The courses are relevant to our African context and my students are more engaged than ever.",
      name: "Amina Omar",
      role: "High School Teacher",
      location: "Cairo, Egypt",
      rating: 5,
      icon: <Test1 />,
    },
    {
      quote:
        "I've completed three courses and already secured a better job. The skills I learned are exactly what employers are looking for!",
      name: "Kwame Mensah",
      role: "Software Developer",
      location: "Accra, Ghana",
      rating: 5,
      icon: <Test2 />,
    },
    {
      quote:
        "As a working mother, the flexibility to learn at my own pace has been invaluable. The mobile app lets me study whenever I have free time.",
      name: "Fatima Habwe",
      role: "Healthcare Professional",
      location: "Dar es Salaam, Tanzania",
      rating: 5,
      icon: <Test3 />,
    },
  ];

  return (
    <section className="py-16 bg-[#F8FAFC]  md:px-6 lg:px-[5rem]">
      <div className=" mx-auto px-4">
        <h1 className="text-[30px] md:text-3xl text-center font-semibold mb-4">
          Digicademi
          <span className="border-b-[3px] border-[#00A63E]">c Succ</span>ess
          Stories
        </h1>

        <p className="text-center text-base text-[#4A5565] mb-12 max-w-2xl mx-auto">
          Hear from students who have transformed their careers through
          Digicademic.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              location={testimonial.location}
              rating={testimonial.rating}
              icon={testimonial.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
