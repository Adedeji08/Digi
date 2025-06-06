import { Play, FileText, BookOpen } from 'lucide-react';
import { Module } from '../../types';


interface CurriculumTabProps {
  modules: Module[];
  setModules: React.Dispatch<React.SetStateAction<Module[]>>;
}

const CurriculumTab: React.FC<CurriculumTabProps> = ({ modules, setModules }) => {
  const toggleModule = (moduleId: string) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { ...module, isExpanded: !module.isExpanded }
        : module
    ));
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'quiz': return <FileText className="w-4 h-4" />;
      case 'exercise': return <BookOpen className="w-4 h-4" />;
      default: return <Play className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-4">
      {modules.map((module) => (
        <div key={module.id} className="border rounded-lg overflow-hidden">
          <button
            className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between"
            onClick={() => toggleModule(module.id)}
          >
            <div>
              <h3 className="font-medium text-gray-900">{module.title}</h3>
              <p className="text-sm text-gray-600">{module.lessonCount} Lessons</p>
            </div>
            <div className="text-gray-400">
              {module.isExpanded ? '−' : '+'}
            </div>
          </button>
          
          {module.isExpanded && (
            <div className="border-t">
              {module.lessons.map((lesson) => (
                <div key={lesson.id} className="p-4 border-b last:border-b-0 flex items-center gap-3 hover:bg-gray-50">
                  <div className="text-blue-600">
                    {getLessonIcon(lesson.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">{lesson.title}</p>
                  </div>
                  <span className="text-sm text-gray-500">{lesson.duration}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CurriculumTab;