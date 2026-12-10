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

export function formatBriefForCopy(
  originalRequest: string,
  brief: {
    projectOverview: string;
    confirmedRequirements: string[];
    unclearRequirements: string[];
    missingInformation: string[];
    evidencePhrases: string[];
    deliverables: string[];
    clientQuestions: string[];
  },
): string {
  const list = (items: string[]) =>
    items.length ? items.map((item) => `- ${item}`).join('\n') : '- (none)';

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
    list(brief.confirmedRequirements),
    '',
    '## Unclear requirements',
    list(brief.unclearRequirements),
    '',
    '## Missing information',
    list(brief.missingInformation),
    '',
    '## Evidence phrases',
    list(brief.evidencePhrases),
    '',
    '## Deliverables checklist',
    list(brief.deliverables),
    '',
    '## Prioritized client questions',
    brief.clientQuestions.length
      ? brief.clientQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')
      : '1. (none)',
  ].join('\n');
}
