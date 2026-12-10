# Project memory

## Product intent & audience

- **BriefReady** – Evidence-Based Project Brief Generator; Vite + React SPA + Supabase Edge Function backend.
- Audience: freelancers/agencies who paste a client request and get a structured brief with Confirmed / Unclear / Missing requirements, evidence quotes, overview, deliverables checklist, prioritized questions.
- Live AI product end to end; user supplies own `GEMINI_API_KEY` as a Supabase Edge Function secret (server-side only, never exposed in frontend).

## Brand personality & voice

- Professional, modern SaaS tone; honest about MVP limitations; clear plain-language error messages rather than fake output.
- Strict accuracy ethos: no invented/paraphrased evidence; assumptions must be visibly labeled as such.

## Visual design & UX direction

- Clean white base with subtle indigo/blue accents; polished cards, color-coded icons for the three requirement categories.
- Lucide icons (incl. logo); `lucide-react` sizing must use props/attributes, not Tailwind size classes (past bug).
- Error banner on generator page displays backend error messages; loading state animates through analysis steps.
- Results view: Constraints, Deadlines, Responsibilities sections, each with supporting quote + "why" explanation, inline editable, per-section copy buttons.
- **Evidence rendering:** each requirement shows three visually separated parts — editable description, indented quote block with quote icon badge (no prefix), "Original evidence from client request" caption beneath, then "Why" explanation. Uniform across all six requirement-bearing sections.
- **Stale-request notice:** editing the original request on results page shows an amber notice ("brief reflects earlier version") with a "Re-analyze request" button.
- **Empty states:** each of the six sections shows a specific, non-implying message instead of generic copy.

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind; `@/` alias imports; shared header/footer. No UI/icon/theme packages beyond `lucide-react`.
- **Gemini integration:**
  - Edge Function `analyze-brief` uses Google Gen AI SDK **v3.9.0** against model **`gemini-3.5-flash-lite`**. API key read server-side only; model name in one backend location only.
  - Automatic retry (up to 4 attempts, short waits) for transient Google "high demand" errors; error shown only if all retries fail.
  - Prompt enforces strict accuracy: quotes must be verbatim substrings of the original request; missing items get no quote; server independently re-verifies each quote and drops non-matching requirements.
  - Comprehensive error handling (invalid JSON, empty/oversized requests, missing key, rate limits) surfaced clearly to frontend.
- **Prompt rules (accuracy):**
  - Client-explicitly-requested items always confirmed, never "To be confirmed"; no invented features.
  - **Anti-inference rules (latest addition, in `supabase/functions/analyze-brief/index.ts` only):** never infer pages/sections/integrations/features from the client's business category (clothing business ≠ catalogue/cart); never convert common industry practices into requirements; every confirmed deliverable must trace to an explicit statement; reasonable but unrequested suggestions must become optional suggestions or clarification questions.
  - Deadlines extracted exactly as stated; date without year → preserved verbatim + clarification question on year; never invent a year/date; vague urgency distinct from specific deadlines.
  - Optional features (payments, accounts, order history, tracking) are clarification questions, never assumed requirements; questions prioritized by scope impact.
- Brief schema unchanged: `project_overview`, `confirmed_requirements`, `unclear_requirements`, `missing_information`, `constraints`, `deadlines`, `responsibilities`, `deliverables_checklist`, `prioritized_client_questions`; each requirement has `description`, `supporting_quote`, `explanation`.
- **Re-analyze flow:** `onReanalyze` prop in `App.tsx` reuses the existing analysis path; loading state during re-run; on failure the existing brief is preserved untouched and error shown; brief replaced only on success. Frontend never generates/modifies evidence quotes; editing descriptions never touches quotes.
- Frontend files: `src/pages/ResultsPage.tsx`, `src/App.tsx`, `src/lib/clipboard.ts`, `src/lib/analysis.ts`. UI/layout/colors preserved — user explicitly forbids redesign or project regeneration.
- No hardcoded sample results used as AI output; no paid services.
- **Verified tests (latest round, after anti-inference rules):** all quotes programmatically verified as exact substrings, zero mismatches.
  - A. Vague clothing request → exactly one confirmed requirement/deliverable ("Clothing business website"); no cart/catalogue/payments — those appeared only as questions.
  - B. Explicit catalogue + cart + card payment → all four requested items confirmed one-to-one with exact quotes, nothing extra.
  - C. Restaurant online ordering, no details → single confirmed requirement/deliverable; payment methods, pickup vs. delivery, menu details became questions.
  - D. Detailed portfolio → four requested items (gallery, about, contact form, blog) confirmed verbatim; "two months" deadline kept, top question asks year.
  - Typecheck and build clean.
- Known issue: ~1 in 3 requests may still fail after retries due to Google capacity; retrying works.

## Open questions & assumptions

- Whether results should persist (localStorage/server) is undecided.
- 8,000-char limit is an assumed sensible cap; confirm with real client requests.
- Consider a paid-tier model variant if "high demand" failures become a recurring UX problem.