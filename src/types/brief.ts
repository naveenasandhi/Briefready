export type RequirementCategory =
  | 'confirmed'
  | 'unclear'
  | 'missing'
  | 'constraints'
  | 'deadlines'
  | 'responsibilities';

export interface Requirement {
  description: string;
  supporting_quote: string;
  explanation: string;
}

export interface BriefSectionData {
  projectOverview: string;
  confirmedRequirements: Requirement[];
  unclearRequirements: Requirement[];
  missingInformation: Requirement[];
  constraints: Requirement[];
  deadlines: Requirement[];
  responsibilities: Requirement[];
  deliverables: string[];
  clientQuestions: string[];
}

export interface AnalyzeResult {
  brief: BriefSectionData;
  removedQuotes: number;
}

export const CATEGORY_META: Record<
  RequirementCategory,
  { label: string; description: string; icon: 'check' | 'help' | 'alert' | 'scale' | 'clock' | 'users' }
> = {
  confirmed: {
    label: 'Confirmed',
    description:
      'Requirements the client stated explicitly. Solid ground you can quote back with confidence.',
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
      'Important information the client never provided. Gaps that would block or derail the project.',
    icon: 'alert',
  },
  constraints: {
    label: 'Constraints',
    description: 'Stated limitations such as budget, technology or scope boundaries.',
    icon: 'scale',
  },
  deadlines: {
    label: 'Deadlines',
    description: 'Anything the request says about timing or urgency.',
    icon: 'clock',
  },
  responsibilities: {
    label: 'Responsibilities',
    description: 'Who does what — tasks owned by the client versus by you.',
    icon: 'users',
  },
};

export const emptyBrief: BriefSectionData = {
  projectOverview: '',
  confirmedRequirements: [],
  unclearRequirements: [],
  missingInformation: [],
  constraints: [],
  deadlines: [],
  responsibilities: [],
  deliverables: [],
  clientQuestions: [],
};
