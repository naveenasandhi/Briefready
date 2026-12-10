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
- **Evidence rendering (updated):** each requirement shows three visually separated parts — editable description, then an indented quote block with a quote icon badge (no "supporting quote:" prefix text), then the "Why" explanation. Applied uniformly across all six requirement-bearing sections.

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind; `@/` alias imports; shared header/footer. No UI/icon/theme packages beyond `lucide-react`.
- **Gemini integration:**
  - Edge Function `analyze-brief` uses Google Gen AI SDK **v3.9.0** against model **`gemini-3.5-flash-lite`** (replaced `gemini-2.5-flash` after 404). API key read server-side only; model name configured in one backend location only.
  - Automatic retry with short waits, up to 4 attempts, for transient Google "high demand" errors; error shown only if all retries fail.
  - Prompt enforces strict accuracy: quotes must be verbatim substrings of the original request; missing items get no quote; server independently re-verifies each quote and drops non-matching requirements.
  - Comprehensive error handling (invalid JSON, empty/oversized requests, missing key, rate limits) surfaced clearly to frontend.
- **Prompt rules (tightened in latest round):**
  - Classification: confirmed = explicit actionable only; vague words ("modern", "simple", "professional") → Unclear; constraints = only actual stated limitations; mobile compatibility = confirmed when explicitly requested; each item in exactly one section (no duplication).
  - Deliverables only from confirmed requirements; speculative items marked "To be confirmed".
  - Overview distinguishes stated needs from assumptions ("the client has not specified…"); unstated responsibilities → section explains clarification needed, no invented assignments.
- Brief schema unchanged: `project_overview`, `confirmed_requirements`, `unclear_requirements`, `missing_information`, `constraints`, `deadlines`, `responsibilities`, `deliverables_checklist`, `prioritized_client_questions`; each requirement has `description`, `supporting_quote`, `explanation`.
- Frontend code: `src/pages/ResultsPage.tsx` renders separated evidence; `src/lib/clipboard.ts` handles copy format; `src/lib/analysis.ts` calls the endpoint. UI/layout/colors preserved — user explicitly forbids redesign or project regeneration.
- No hardcoded sample results used as AI output.
- **Live backend verified:** bakery request tested 4× with programmatic substring check on all quotes (zero mismatches). Correct behavior: "work on mobile" confirmed, "modern/simple/professional" unclear, constraints empty, urgent-but-undated deadline with question for launch date. Known issue: ~1 in 3 requests may fail after retries due to Google capacity; retrying works.

## Open questions & assumptions

- Whether results should persist (localStorage/server) is undecided.
- 8,000-char limit is an assumed sensible cap; confirm with real client requests.
- Consider a paid-tier model variant if "high demand" failures become a recurring UX problem.