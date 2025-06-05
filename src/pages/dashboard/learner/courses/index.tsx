import React from 'react';
import Button from '../../../../components/button'


interface Course {
  id: string;
  title: string;
  students: number;
  updatedAt: string;
  thumbnail: string;
}

const courses = [
  {
    id: '1',
    title: 'Introduction to React',
    students: 150,
    updatedAt: '2024-03-15',
    thumbnail: 'https://placeholder.com/react-course'
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    students: 120,
    updatedAt: '2024-03-14',
    thumbnail: 'https://placeholder.com/js-course'
  },
  {
    id: '3',
    title: 'Web Development Basics',
    students: 200,
    updatedAt: '2024-03-13',
    thumbnail: 'https://placeholder.com/web-course'
  },
  {
    id: '4',
    title: 'TypeScript Fundamentals',
    students: 85,
    updatedAt: '2024-03-12',
    thumbnail: 'https://placeholder.com/ts-course'
  }
];

const CoursesPage: React.FC = () => {
  const handleCreateCourse = () => {
    // TODO: Implement course creation logic
    console.log('Create course clicked');
  };

  const handleEditCourse = (courseId: string) => {
    // TODO: Implement course editing logic
    console.log('Edit course clicked', courseId);
  };

  const handleMoreOptions = (courseId: string) => {
    // TODO: Implement more options logic
    console.log('More options clicked', courseId);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E2939]">My courses</h1>
          <p className="text-[#4A5565] mt-1">Manage and create courses to share your knowledge</p>
        </div>
        <Button
          variant="primary"
          className="bg-[#1D4ED8] text-white"
          onClick={handleCreateCourse}
        >
          Create course
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-100 rounded-md overflow-hidden">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-[#1E2939] font-semibold mb-2">{course.title}</h3>
            <div className="flex items-center text-sm text-[#4A5565] space-x-4">
              <span>{course.students} students</span>
              <span>•</span>
              <span>Updated {new Date(course.updatedAt).toLocaleDateString()}</span>
            </div>
            <div className="mt-4 flex space-x-2">
              <Button
                // variant="outline"
                size="sm"
                className="flex-1 hover:bg-gray-50"
                onClick={() => handleEditCourse(course.id)}
              >
                Edit course
              </Button>
              <Button
                // variant="outline"
                size="sm"
                className="flex-1 hover:bg-gray-50"
                onClick={() => handleMoreOptions(course.id)}
              >
                More
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;