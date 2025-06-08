export interface Profile {
  id: string;
  firstname: string;
  lastname: string;
  fullname: string;
  email: string;
  phone: string;
  company_id: string;
  company_name: string;
  role_id: string;
  created_at: string; // ISO date string
  is_admin_verified: boolean;
  role:string
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: {
    name: string;
    title: string;
    avatar: string;
    experience: string;
  };
  rating: number;
  reviewCount: number;
  duration: string;
  lessons: number;
  level: string;
  language: string;
  lastUpdated: string;
  topics: string[];
  features: string[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'exercise';
}

export interface Module {
  id: string;
  title: string;
  lessonCount: number;
  lessons: Lesson[];
  isExpanded: boolean;
}

export interface Review {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  rating: number;
  comment: string;
  timeAgo: string;
}

export interface LearningOutcome {
  id: string;
  text: string;
}

export interface PrerequisiteOutcome {
  id: string;
  text: string;
}

export interface CourseSection {
  id: string;
  title: string;
  items: string[];
}

export interface CourseData {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  tags: string;
  learningOutcomes: LearningOutcome[];
  sections: CourseSection[];
}

export interface CourseDataPre {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  tags: string;
  learningOutcomes: PrerequisiteOutcome[];
  sections: CourseSection[];
}

export interface AnalyticsData {
  _id?: string;
  lesson: string;
  views?: string;
  avg?: number;
  completion?: string;
  rating?: string;
}