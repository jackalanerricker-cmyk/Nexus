export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AnalysisType {
  PROJECT_SCOPE = 'Project Scope',
  TECHNICAL_FEASIBILITY = 'Technical Feasibility',
  CREATIVE_DIRECTION = 'Creative Direction'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WorkItem {
  id: number;
  client: string;
  category: string;
  image: string;
  year: string;
}