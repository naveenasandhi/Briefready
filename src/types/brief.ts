export type RequirementCategory = 'confirmed' | 'unclear' | 'missing';

export interface BriefSectionData {
  projectOverview: string;
  confirmedRequirements: string[];
  unclearRequirements: string[];
  missingInformation: string[];
  evidencePhrases: string[];
  deliverables: string[];
  clientQuestions: string[];
}

export type BriefField = keyof BriefSectionData;

export interface AnalysisState {
  originalRequest: string;
  brief: BriefSectionData | null;
}

export const CATEGORY_META: Record<
  RequirementCategory,
  { label: string; description: string; icon: 'check' | 'help' | 'alert' }
> = {
  confirmed: {
    label: 'Confirmed',
    description:
      'Requirements the client stated clearly. Solid ground you can quote back with confidence.',
    icon: 'check',
  },
  unclear: {
    label: 'Unclear',
    description:
      'Requirements mentioned but vague or ambiguous. They need refinement before any commitment.',
    icon: 'help',
  },
  missing: {
    label: 'Missing',
    description:
      'Essential information the client never provided. Gaps that would block or derail the project.',
    icon: 'alert',
  },
};

export const emptyBrief: BriefSectionData = {
  projectOverview: '',
  confirmedRequirements: [],
  unclearRequirements: [],
  missingInformation: [],
  evidencePhrases: [],
  deliverables: [],
  clientQuestions: [],
};
