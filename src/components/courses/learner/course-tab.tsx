import { useState } from 'react';
import { Course, Module, Review } from '../../types';
import OverviewTab from './overview-tab';
import CurriculumTab from './curriculum-tab';
import InstructorTab from './instructor-tab';
import ReviewsTab from './reviews-tab';


interface CourseTabsProps {
  course: Course;
  modules: Module[];
  setModules: React.Dispatch<React.SetStateAction<Module[]>>;
  reviews: Review[];
}

const CourseTabs: React.FC<CourseTabsProps> = ({ course, modules, setModules, reviews }) => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'educators', label: 'Educators' },
    { id: 'reviews', label: 'Reviews' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab course={course} />;
      case 'curriculum':
        return <CurriculumTab modules={modules} setModules={setModules} />;
      case 'educators':
        return <InstructorTab course={course} />;
      case 'reviews':
        return <ReviewsTab reviews={reviews} rating={course.rating} reviewCount={course.reviewCount} />;
      default:
        return <OverviewTab course={course} />;
    }
  };

  return (
    <div className="shadow-sm mb-6">
      <div className="flex bg-[#EFF6FF] w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`px-6 py-4 font-medium text-sm rounded-lg transition-colors ${
              activeTab === tab.id
                ? 'bg-[#FFFFFF] text-[#1F2937] p 2'
                : 'text-[#1447E6]'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default CourseTabs;