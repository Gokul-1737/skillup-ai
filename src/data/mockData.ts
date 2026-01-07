export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'tool';
  level?: 'beginner' | 'intermediate' | 'advanced';
  learned?: boolean;
}

export interface CareerGoal {
  id: string;
  title: string;
  icon: string;
  description: string;
  requiredSkills: string[];
  avgSalary: string;
  growthRate: string;
}

export interface Course {
  id: string;
  title: string;
  platform: string;
  platformIcon: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  skills: string[];
  url?: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  skills: string[];
  completed?: boolean;
  current?: boolean;
}

export interface YearlyRoadmap {
  year: number;
  title: string;
  color: string;
  items: string[];
  icon: string;
}

export const extractedSkills: Skill[] = [
  { id: '1', name: 'Python', category: 'technical', level: 'intermediate', learned: true },
  { id: '2', name: 'Excel', category: 'tool', level: 'intermediate', learned: true },
  { id: '3', name: 'Data Cleaning', category: 'technical', level: 'beginner', learned: true },
  { id: '4', name: 'Communication', category: 'soft', level: 'intermediate', learned: true },
  { id: '5', name: 'Problem Solving', category: 'soft', level: 'intermediate', learned: true },
];

export const missingSkills: Skill[] = [
  { id: '6', name: 'SQL', category: 'technical', level: 'beginner', learned: false },
  { id: '7', name: 'Tableau', category: 'tool', level: 'beginner', learned: false },
  { id: '8', name: 'Statistics', category: 'technical', level: 'beginner', learned: false },
  { id: '9', name: 'Power BI', category: 'tool', level: 'beginner', learned: false },
  { id: '10', name: 'Machine Learning Basics', category: 'technical', level: 'beginner', learned: false },
];

export const careerGoals: CareerGoal[] = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    icon: '📊',
    description: 'Analyze data to help businesses make informed decisions',
    requiredSkills: ['Python', 'SQL', 'Excel', 'Tableau', 'Statistics'],
    avgSalary: '$65,000 - $95,000',
    growthRate: '+25%',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: '🔬',
    description: 'Build predictive models and extract insights from complex data',
    requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Deep Learning'],
    avgSalary: '$95,000 - $140,000',
    growthRate: '+36%',
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    icon: '💻',
    description: 'Build complete web applications from frontend to backend',
    requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL', 'REST APIs'],
    avgSalary: '$80,000 - $130,000',
    growthRate: '+22%',
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    icon: '🤖',
    description: 'Design and implement AI solutions and intelligent systems',
    requiredSkills: ['Python', 'Deep Learning', 'TensorFlow', 'NLP', 'Computer Vision'],
    avgSalary: '$120,000 - $180,000',
    growthRate: '+40%',
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    icon: '🎯',
    description: 'Lead product development and strategy from conception to launch',
    requiredSkills: ['Analytics', 'Communication', 'Strategy', 'User Research', 'Agile'],
    avgSalary: '$100,000 - $150,000',
    growthRate: '+18%',
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    icon: '☁️',
    description: 'Design and manage cloud infrastructure and services',
    requiredSkills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
    avgSalary: '$90,000 - $140,000',
    growthRate: '+28%',
  },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'SQL for Data Analysis',
    platform: 'Coursera',
    platformIcon: '🎓',
    duration: '4 weeks',
    level: 'Beginner',
    rating: 4.8,
    skills: ['SQL', 'Database Management'],
  },
  {
    id: '2',
    title: 'Tableau Fundamentals',
    platform: 'Udemy',
    platformIcon: '📚',
    duration: '6 weeks',
    level: 'Beginner',
    rating: 4.7,
    skills: ['Tableau', 'Data Visualization'],
  },
  {
    id: '3',
    title: 'Statistics for Data Science',
    platform: 'edX',
    platformIcon: '🏛️',
    duration: '8 weeks',
    level: 'Intermediate',
    rating: 4.6,
    skills: ['Statistics', 'Probability'],
  },
  {
    id: '4',
    title: 'Advanced Excel for Analytics',
    platform: 'LinkedIn Learning',
    platformIcon: '💼',
    duration: '3 weeks',
    level: 'Intermediate',
    rating: 4.5,
    skills: ['Excel', 'Pivot Tables', 'VBA'],
  },
  {
    id: '5',
    title: 'Python for Data Analysis',
    platform: 'DataCamp',
    platformIcon: '🐍',
    duration: '5 weeks',
    level: 'Beginner',
    rating: 4.9,
    skills: ['Python', 'Pandas', 'NumPy'],
  },
  {
    id: '6',
    title: 'Power BI Essential Training',
    platform: 'Pluralsight',
    platformIcon: '🔷',
    duration: '4 weeks',
    level: 'Beginner',
    rating: 4.6,
    skills: ['Power BI', 'DAX'],
  },
];

export const roadmapItems: RoadmapItem[] = [
  {
    id: '1',
    title: 'SQL Training',
    description: 'Master SQL queries, joins, and database management fundamentals',
    duration: '4 weeks',
    level: 'Beginner',
    skills: ['SQL', 'Database Design'],
    completed: false,
    current: true,
  },
  {
    id: '2',
    title: 'Advanced Excel',
    description: 'Learn pivot tables, VLOOKUP, macros, and data modeling',
    duration: '3 weeks',
    level: 'Intermediate',
    skills: ['Excel', 'Data Modeling'],
    completed: false,
  },
  {
    id: '3',
    title: 'Tableau Visualization',
    description: 'Create interactive dashboards and compelling data stories',
    duration: '6 weeks',
    level: 'Beginner',
    skills: ['Tableau', 'Data Visualization'],
    completed: false,
  },
  {
    id: '4',
    title: 'Statistics Basics',
    description: 'Understand probability, hypothesis testing, and statistical analysis',
    duration: '8 weeks',
    level: 'Intermediate',
    skills: ['Statistics', 'Probability'],
    completed: false,
  },
  {
    id: '5',
    title: 'Power BI Mastery',
    description: 'Build enterprise-grade reports and dashboards',
    duration: '4 weeks',
    level: 'Intermediate',
    skills: ['Power BI', 'DAX'],
    completed: false,
  },
];

export const yearlyRoadmap: YearlyRoadmap[] = [
  {
    year: 1,
    title: 'Foundation Year',
    color: 'blue',
    icon: '📘',
    items: [
      'Learn Python basics and syntax',
      'Build mini projects (calculators, games)',
      'Join coding clubs and workshops',
      'Complete online Python course',
      'Start learning version control (Git)',
    ],
  },
  {
    year: 2,
    title: 'Skill Building Year',
    color: 'green',
    icon: '📗',
    items: [
      'Master SQL and database concepts',
      'Advanced Excel with pivot tables',
      'Work on team projects',
      'Publish projects on GitHub',
      'Start building portfolio',
    ],
  },
  {
    year: 3,
    title: 'Specialization Year',
    color: 'orange',
    icon: '📙',
    items: [
      'Learn Tableau / Power BI',
      'Participate in hackathons',
      'Attend symposiums and tech talks',
      'Complete data analysis projects',
      'Get industry certifications',
    ],
  },
  {
    year: 4,
    title: 'Career Prep Year',
    color: 'purple',
    icon: '📕',
    items: [
      'Advanced Statistics & ML basics',
      'Complete capstone project',
      'Apply for internships',
      'Prepare for competitions',
      'Build interview-ready resume',
    ],
  },
];

export const userProgress = {
  completedSkills: ['Python', 'Excel', 'Data Cleaning'],
  inProgressSkills: ['SQL'],
  toLearnSkills: ['Tableau', 'Statistics', 'Power BI'],
  overallProgress: 45,
  coursesCompleted: 2,
  coursesInProgress: 1,
  hoursLearned: 48,
  streakDays: 12,
  badges: [
    { id: '1', name: 'Python Pro', icon: '🐍', earned: true },
    { id: '2', name: 'Excel Expert', icon: '📊', earned: true },
    { id: '3', name: 'Data Cleaner', icon: '🧹', earned: true },
    { id: '4', name: 'SQL Master', icon: '💾', earned: false },
    { id: '5', name: 'Viz Wizard', icon: '📈', earned: false },
  ],
};
