import React, { useState } from "react";
import {  Plus, GripVertical } from "lucide-react";
import { CourseSection } from "../../types";

export const CourseSections: React.FC<{
  sections: CourseSection[];
  setSections: React.Dispatch<React.SetStateAction<CourseSection[]>>;
}> = ({ sections, setSections }) => {
  const addSection = () => {
    const newSection: CourseSection = {
      id: Date.now().toString(),
      title: `Section ${sections.length + 1}`,
      items: []
    };
    setSections(prev => [...prev, newSection]);
  };

  const addCurriculumItem = (sectionId: string) => {
    setSections(prev => prev.map(section =>
      section.id === sectionId
        ? { ...section, items: [...section.items, `Item ${section.items.length + 1}`] }
        : section
    ));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">Course sections</h3>
      
      {sections.map((section) => (
        <div key={section.id} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <GripVertical size={16} className="text-gray-400" />
            <span className="font-medium text-gray-900">{section.title}</span>
            <button className="ml-auto px-3 py-1 text-sm text-blue-600 border border-blue-200 rounded hover:bg-blue-50 transition-colors">
              Content
            </button>
          </div>
          
          {section.items.length > 0 && (
            <div className="ml-6 space-y-2 mb-3">
              {section.items.map((item, index) => (
                <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  {item}
                </div>
              ))}
            </div>
          )}
          
          <button
            onClick={() => addCurriculumItem(section.id)}
            className="ml-6 flex items-center gap-2 px-3 py-1 text-sm text-blue-600 hover:text-blue-700 transition-colors"
          >
            <Plus size={14} />
            Curriculum item
          </button>
        </div>
      ))}
      
      <button
        onClick={addSection}
        className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors"
      >
        <Plus size={16} />
        Add section
      </button>
    </div>
  );
};