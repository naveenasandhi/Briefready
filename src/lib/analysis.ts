import type { BriefSectionData, AnalyzeResult } from '@/types/brief';

const ANALYZE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-brief`;

/**
 * Calls the secure server-side analysis function, which holds the Gemini API
 * key and never exposes it to the browser. The response is validated before
 * it reaches the UI.
 */
export async function analyzeRequest(request: string): Promise<BriefSectionData> {
  let response: Response;
  try {
    response = await fetch(ANALYZE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ request }),
    });
  } catch {
    throw new Error(
      'Could not reach the analysis service. Check your connection and try again.',
    );
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    // fall through to the status-based error below
  }

  if (!response.ok) {
    const message =
      payload && typeof payload === 'object' && 'error' in payload &&
      typeof (payload as { error: unknown }).error === 'string'
        ? (payload as { error: string }).error
        : `The analysis failed (error ${response.status}).`;
    throw new Error(message);
  }

  if (
    !payload ||
    typeof payload !== 'object' ||
    !('brief' in payload) ||
    typeof (payload as { brief: unknown }).brief !== 'object'
  ) {
    throw new Error('The analysis returned an unexpected response. Please try again.');
  }

  const { brief } = payload as {
    brief: Record<string, unknown>;
    removedQuotes?: number;
  };

  return {
    projectOverview: typeof brief.project_overview === 'string' ? brief.project_overview : '',
    confirmedRequirements: brief.confirmed_requirements ?? [],
    unclearRequirements: brief.unclear_requirements ?? [],
    missingInformation: brief.missing_information ?? [],
    constraints: brief.constraints ?? [],
    deadlines: brief.deadlines ?? [],
    responsibilities: brief.responsibilities ?? [],
    deliverables: brief.deliverables_checklist ?? [],
    clientQuestions: brief.prioritized_client_questions ?? [],
  } as BriefSectionData;
}
