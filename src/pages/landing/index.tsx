import React from "react";
import Hero from "../../components/landing/hero";
import FeaturedCourses from "../../components/landing/featured-courses";
import TopCategories from "../../components/landing/top-categories";
import CareerPaths from "../../components/landing/career-path";
import EducatorSection from "../../components/landing/education";
import FeatureSection from "../../components/landing/feature-section";
import TestimonialsSection from "../../components/landing/testimonial-section";
import PartnersSection from "../../components/landing/partner-section";
import NewsLetter from "../../components/landing/newsletter";
import Footer from "../../components/layouts/footer";

const LandingPage = () => {
  return (
    <div className="w-full">
      <Hero />
      <FeaturedCourses />
      <TopCategories />
      <CareerPaths />
      <EducatorSection />
      <FeatureSection />
      <TestimonialsSection />
      <PartnersSection />
      <NewsLetter />
      <Footer />
    </div>
  );
};

export default LandingPage;
