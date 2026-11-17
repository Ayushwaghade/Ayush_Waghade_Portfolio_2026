export interface ServerParsedIntent {
  role: string;
  seniority: 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Founding' | 'General';
  companyStage: 'Early Startup' | 'Growth / Scaleup' | 'Enterprise / Big Tech' | 'Agency / Studio' | 'General';
  tone: 'scrappy & direct' | 'systematic & technical' | 'balanced & impact-driven';
  targetStack: string[];
  keyFocus: string[];
  intentSummary: string;
  sourceText?: string;
  confidence: number;
  isCustomQuery: boolean;
}
