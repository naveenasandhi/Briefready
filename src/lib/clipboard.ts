import type { BriefSectionData, Requirement } from '@/types/brief';

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

function requirementList(items: Requirement[]): string {
  if (!items.length) return '- (none)';
  return items
    .map((r) =>
      r.supporting_quote
        ? `- ${r.description}\n  Evidence: "${r.supporting_quote}"`
        : `- ${r.description}`,
    )
    .join('\n');
}

function bulletList(items: string[]): string {
  return items.length ? items.map((item) => `- ${item}`).join('\n') : '- (none)';
}

export function formatBriefForCopy(
  originalRequest: string,
  brief: BriefSectionData,
): string {
  return [
    'PROJECT BRIEF — generated with BRIEFREADY',
    '',
    '## Original client request',
    originalRequest.trim(),
    '',
    '## Project overview',
    brief.projectOverview.trim() || '(not yet filled in)',
    '',
    '## Confirmed requirements',
    requirementList(brief.confirmedRequirements),
    '',
    '## Unclear requirements',
    requirementList(brief.unclearRequirements),
    '',
    '## Missing information',
    requirementList(brief.missingInformation),
    '',
    '## Constraints',
    requirementList(brief.constraints),
    '',
    '## Deadlines',
    requirementList(brief.deadlines),
    '',
    '## Responsibilities',
    requirementList(brief.responsibilities),
    '',
    '## Deliverables checklist',
    bulletList(brief.deliverables),
    '',
    '## Prioritized client questions',
    brief.clientQuestions.length
      ? brief.clientQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')
      : '1. (none)',
  ].join('\n');
}
