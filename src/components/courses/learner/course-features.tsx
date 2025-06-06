import { CheckCircle } from 'lucide-react';

interface CourseFeaturesProps {
  features: string[];
}

const CourseFeatures: React.FC<CourseFeaturesProps> = ({ features }) => (
  <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
    <h3 className="text-lg font-semibold mb-4">This course includes:</h3>
    <div className="space-y-3">
      {features.map((feature, index) => (
        <div key={index} className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">{feature}</span>
        </div>
      ))}
    </div>
  </div>
);

export default CourseFeatures;