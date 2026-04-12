export type QuestionCategory = 
  | 'Growth Mindset'
  | 'Achievement Motivation'
  | 'Emotional Intelligence'
  | 'Logical Thinking'
  | 'Learning Agility'
  | 'Stress Management'
  | 'Adaptability'
  | 'Collaboration & Teamwork'
  | 'Responsibility & Discipline'
  | 'Risk Orientation';

export type Question = {
  id: string;
  text: string;
  category: QuestionCategory;
};

export type UserInfo = {
  name: string;
  email: string;
  mobile: string;
  purpose: string;
  dob?: string;
  qualification?: string;
  gender?: 'male' | 'female' | 'other';
};

export type Response = {
  questionId: string;
  value: number; // 1-5
};

export type TraitScore = {
  trait: QuestionCategory;
  score: number; // 0-100
  interpretation: string;
  careerImpact: string;
  suggestion: string;
};

export type ReportData = {
  overallScore: number;
  summary: string;
  traits: TraitScore[];
  bestDomains: string[];
  workEnvironment: {
    best: string[];
    lessSuitable: string[];
  };
  developmentSuggestions: {
    shortTerm: string[];
    midTerm: string[];
    longTerm: string[];
  };
  personalityDevelopment: string[];
  finalConclusion: string;
  mastersOptions: {
    title: string;
    why: string[];
    careers: string[];
    rating: number;
  }[];
};

export type AssessmentResult = {
  userInfo: UserInfo;
  responses: Response[];
  timestamp: any;
  paymentStatus: 'pending' | 'submitted' | 'verified';
  screenshotUrl?: string;
  report?: ReportData;
};
