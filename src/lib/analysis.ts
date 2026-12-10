import type { BriefSectionData } from '@/types/brief';

/**
 * Placeholder for the real analysis call.
 *
 * In the next stage this will POST the request to a secure server-side
 * function that proxies the Gemini API (the key never touches the browser)
 * and return a structured BriefSectionData. Until then it rejects so the
 * UI shows an honest error instead of fake results.
 */
export async function analyzeRequest(_request: string): Promise<BriefSectionData> {
  throw new Error(
    'The analysis engine is not connected yet. The full interface is in place — the server-side Gemini analysis will be wired in the next stage.',
  );
}
