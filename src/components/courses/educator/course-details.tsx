import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import {
  CourseData,
  LearningOutcome,
  CourseDataPre,
  PrerequisiteOutcome,
} from "../../types";
import Input from "../../input";
import Select from "../../select";

export const CourseDetails: React.FC<{
  courseData: CourseData;
  preCourseData: CourseDataPre;
  setCourseData: React.Dispatch<React.SetStateAction<CourseData>>;
  setPreCourseData: React.Dispatch<React.SetStateAction<CourseDataPre>>;
}> = ({ courseData, setCourseData, setPreCourseData, preCourseData }) => {

  const addLearningOutcome = () => {
    const newOutcome: LearningOutcome = {
      id: Date.now().toString(),
      text: "",
    };
    setCourseData((prev) => ({
      ...prev,
      learningOutcomes: [...prev.learningOutcomes, newOutcome],
    }));
  };

   const addPreOutcome = () => {
    const newOutcome: PrerequisiteOutcome = {
      id: Date.now().toString(),
      text: "",
    };
    setPreCourseData((prev) => ({
      ...prev,
      preOutcomes: [...prev.learningOutcomes, newOutcome],
    }));
  };

  const updateLearningOutcome = (id: string, text: string) => {
    setCourseData((prev) => ({
      ...prev,
      learningOutcomes: prev.learningOutcomes.map((outcome) =>
        outcome.id === id ? { ...outcome, text } : outcome
      ),
    }));
  };

  const removeLearningOutcome = (id: string) => {
    setCourseData((prev) => ({
      ...prev,
      learningOutcomes: prev.learningOutcomes.filter(
        (outcome) => outcome.id !== id
      ),
    }));
  };

  const removePreOutcome = (id: string) => {
    setCourseData((prev) => ({
      ...prev,
      learningOutcomes: prev.learningOutcomes.filter(
        (outcome) => outcome.id !== id
      ),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Course Title */}
      <div>
        <Input
          type="text"
          label=" Course title"
          placeholder="e.g. UX Design Fundamentals"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={courseData.title}
          onChange={(e) =>
            setCourseData((prev) => ({ ...prev, title: e.target.value }))
          }
        />
      </div>

      {/* Course Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Course Description
        </label>
        <textarea
          placeholder="Provide a detailed description of your course"
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          value={courseData.description}
          onChange={(e) =>
            setCourseData((prev) => ({ ...prev, description: e.target.value }))
          }
        />
      </div>

      {/* Category and Difficulty */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Select
            name="time"
            options={[
              { value: "", label: "Select category" },
              { value: "day1", label: "Design" },
              { value: "dat2", label: "Development" },
              { value: "dat2", label: "Business" },
              { value: "dat2", label: "Marketing" },
            ]}
            label="Category"
            value="all"
            onChange={() => {}}
          />
        </div>

        <div>
          <Select
            name="time"
            options={[
              { value: "", label: "Select level" },
              { value: "day1", label: "Beginner" },
              { value: "dat2", label: "Intermediate" },
              { value: "dat2", label: "Advanced" },
            ]}
            label=" Difficulty Level"
            value="all"
            onChange={() => {}}
          />
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tags (separated by commas)
        </label>
        <Input
          type="text"
          placeholder="e.g. design, ux, interface"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={courseData.tags}
          onChange={(e) =>
            setCourseData((prev) => ({ ...prev, tags: e.target.value }))
          }
        />
      </div>

      {/* Learning Outcomes */}
      <div className="border rounded-l-xl p-5">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          What students will learn
        </h3>
        <div className="space-y-3">
          {courseData.learningOutcomes.map((outcome, index) => (
            <div key={outcome.id} className="flex items-center gap-3">
              <Input
                type="text"
                placeholder={`Learning outcome #${index + 1}`}
                className="flex-1 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={outcome.text}
                onChange={(e) =>
                  updateLearningOutcome(outcome.id, e.target.value)
                }
              />
              <button
                onClick={() => removeLearningOutcome(outcome.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={addLearningOutcome}
            className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors"
          >
            <Plus size={16} />
            Add learning outcome
          </button>
        </div>
      </div>

      <div className="border rounded-l-xl p-5">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Prerequisites
        </h3>
        <div className="space-y-3">
          {courseData.learningOutcomes.map((outcome, index) => (
            <div key={outcome.id} className="flex items-center gap-3">
              <Input
                type="text"
                placeholder={`Prerequisite #${index + 1}`}
                className="flex-1 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={outcome.text}
                onChange={(e) =>
                  updateLearningOutcome(outcome.id, e.target.value)
                }
              />
              <button
                onClick={() => removePreOutcome(outcome.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={addPreOutcome}
            className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors"
          >
            <Plus size={16} />
            Add prerequisites outcome
          </button>
        </div>
      </div>
    </div>
  );
};
