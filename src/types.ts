export type RiskLevel = 'high' | 'medium' | 'low' | 'favorable';

export interface Clause {
  id: string;
  section: string;
  title: string;
  riskLevel: RiskLevel;
  summary: string;
  keyFindings: string[];
  fullText: string;
  page: number;
}

export interface EntityExtraction {
  parties: string[];
  effectiveDate: string;
  compensation?: string;
  governingLaw?: string;
  term?: string;
}

export interface RiskFinding {
  id: string;
  section: string;
  title: string;
  riskLevel: RiskLevel;
  description: string;
  clauseExtract?: string;
  category: 'Compliance' | 'Financial' | 'Operational' | 'Intellectual Property';
  score: number;
}

export interface Recommendation {
  id: number;
  title: string;
  description: string;
  draftLanguage?: string;
}

export interface LegalDocument {
  id: string;
  title: string;
  fileName: string;
  type: 'PDF' | 'DOCX' | 'TXT';
  dateAdded: string;
  status: 'analyzed' | 'analyzing' | 'draft';
  overallRiskScore: number;
  overallRiskLevel: RiskLevel;
  fileSize: string;
  pageCount: number;
  executiveSummary: string;
  entities: EntityExtraction;
  clauses: Clause[];
  findings: RiskFinding[];
  recommendations: Recommendation[];
  vendorName?: string;
  matterId?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  citations?: { label: string; clauseId?: string; page?: number }[];
}

export type ActiveScreen = 
  | 'home'
  | 'dashboard'
  | 'upload'
  | 'summary'
  | 'clauses'
  | 'viewer'
  | 'chat'
  | 'docs'
  | 'report'
  | 'auth';
