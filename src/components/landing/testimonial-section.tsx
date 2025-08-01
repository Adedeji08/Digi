import React from "react";
import TestimonialCard from "./cards/testimonial-card";
import { Test1, Test2, Test3 } from "../../assets/icons";

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote:
        "Digicademic, it has transformed our students' learning experience. Now, from lesson plans to assessments, everything is well-organised and accessible—even offline. This change has introduced greater consistency and boosted confidence within our team classrooms.",
      name: "Prof. A.U. Oghenekaro",
      role: "Director of ICT, University of Benin",
      location: "Edo, Nigeria",
      rating: 5,
    },
    {
      quote:
        "As a rural school with limited infrastructure, Digicademic provided us with a digital leap. Our students now interact with real-time content and digital tools, making learning more engaging and prepared for the future.",
      name: "Mrs. Hauwa Abubakar",
      role: "Principal, Govt. Secondary School, Wukari",
      location: "Taraba, Nigeria",
      rating: 5,
    },
    {
      quote:
        "We’ve observed a notable increase in student participation and teacher efficiency since integrating Digicademic. It has made curriculum delivery more seamless and measurable.",
      name: "Mr. Jide Adebayo",
      role: "Director of Studies, Supreme Star College",
      location: "Lagos, Nigeria",
      rating: 5,
    },
    {
      quote:
        "Digicademic delivered technology right to our doorstep—literally. Our teachers now upload notes, give assignments, and track progress digitally. It's a game-changer for public education.",
      name: "Mrs. Funmi Ogunlana",
      role: "Principal, St. Paul’s Senior School",
      location: "Osun, Nigeria",
      rating: 5,
    },
    {
      quote:
        "With Digicademic, we have bridged the digital divide in our classrooms. Even in low-bandwidth situations, students learn at the same pace without disruption.",
      name: "Rev. Fr. Emmanuel Uche",
      role: "Administrator, Holy Child Seminary School",
      location: "Abia, Nigeria",
      rating: 5,
    },
    {
      quote:
        "Parents are now more involved in their children's academic life, thanks to Digicademic’s performance tracking tools. It has closed the communication gap between school and home.",
      name: "Mrs. Florence Adeyemi",
      role: "PTA Chair, Royal Scholars Academy",
      location: "Ibadan, Nigeria",
      rating: 5,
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
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
