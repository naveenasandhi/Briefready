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
- **Evidence rendering:** each requirement shows three visually separated parts — editable description, indented quote block with quote icon badge (no "supporting quote:" prefix), then "Why" explanation. Applied uniformly across all six requirement-bearing sections.

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind; `@/` alias imports; shared header/footer. No UI/icon/theme packages beyond `lucide-react`.
- **Gemini integration:**
  - Edge Function `analyze-brief` uses Google Gen AI SDK **v3.9.0** against model **`gemini-3.5-flash-lite`**. API key read server-side only; model name in one backend location only.
  - Automatic retry (up to 4 attempts, short waits) for transient Google "high demand" errors; error shown only if all retries fail.
  - Prompt enforces strict accuracy: quotes must be verbatim substrings of the original request; missing items get no quote; server independently re-verifies each quote and drops non-matching requirements.
  - Comprehensive error handling (invalid JSON, empty/oversized requests, missing key, rate limits) surfaced clearly to frontend.
- **Prompt rules (latest round — deliverables/deadlines/missing-info accuracy):**
  - Deliverables: client-explicitly-requested deliverables are always confirmed, never "To be confirmed"; only unresolved additional details get that label; no invented features.
  - Deadlines: extract dates/urgency exactly as stated; date without year → preserved verbatim + clarification question asking which year; never invent a year or exact delivery date; vague urgency ("ASAP") distinct from specific deadlines.
  - Missing information: optional features (payment gateways, customer accounts, order history, delivery tracking) are clarification questions, never assumed requirements; questions prioritized by scope impact.
- Brief schema unchanged: `project_overview`, `confirmed_requirements`, `unclear_requirements`, `missing_information`, `constraints`, `deadlines`, `responsibilities`, `deliverables_checklist`, `prioritized_client_questions`; each requirement has `description`, `supporting_quote`, `explanation`.
- Frontend code: `src/pages/ResultsPage.tsx` renders separated evidence; `src/lib/clipboard.ts` copy format; `src/lib/analysis.ts` calls endpoint. UI/layout/colors preserved — user explicitly forbids redesign or project regeneration.
- No hardcoded sample results used as AI output.
- **Latest verified tests (programmatic substring check on all quotes, zero mismatches):**
  - Clothing business ("need it by March 15"): deliverables all confirmed (no "To be confirmed"); deadline preserved "March 15" exactly; top question asks which year; payments/accounts/order tracking only as questions.
  - Portfolio ("just my photos and an about page"): confirmed only portfolio site + about page; optional features asked about, not assumed.
  - Restaurant food-ordering ("ready before the holidays"): confirmed site + online ordering with delivery; "before the holidays" kept without invented date; payment handling, delivery zones, accounts, tracking in prioritized questions.
  - Only file changed in latest round: `supabase/functions/analyze-brief/index.ts` (prompt rules only).
- Known issue: ~1 in 3 requests may still fail after retries due to Google capacity; retrying works.

## Open questions & assumptions

- Whether results should persist (localStorage/server) is undecided.
- 8,000-char limit is an assumed sensible cap; confirm with real client requests.
- Consider a paid-tier model variant if "high demand" failures become a recurring UX problem.