export type LearningStatus = 'Exploring' | 'Building' | 'Applied';

export interface LearningProblem {
  number: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pattern: string;
  complexity: string;
  interviewTip?: string;
  realTimeUsage?: string;
  code?: string;
  solutions?: {
    js: string;
    python: string;
    java: string;
  };
}

export interface LearningTopic {
  id: string;
  title: string;
  status: LearningStatus;
  updatedAt: string;
  summary: string;
  takeaways: string[];
  examples?: {
    title: string;
    detail: string;
  }[];
  problems?: LearningProblem[];
  appliedIn?: {
    name: string;
    href: string;
  };
  articleUrl?: string;
}

export interface LearningSkillGroup {
  id: string;
  skillset: string;
  topics: LearningTopic[];
}
