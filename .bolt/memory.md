# Project memory

## Product intent & audience

- **BriefReady** – Evidence-Based Project Brief Generator; Vite + React SPA + Supabase Edge Function backend.
- Audience: freelancers/agencies who paste a client request and get a structured brief with Confirmed / Unclear / Missing requirements, evidence quotes, overview, deliverables checklist, prioritized questions.
- Live AI product end to end; user supplies own `GEMINI_API_KEY` as a Supabase Edge Function secret (server-side only, never exposed in frontend).

## Brand personality & voice

- Professional, modern SaaS tone; honest about MVP limitations; clear plain-language error messages rather than fake output.

## Visual design & UX direction

- Clean white base with subtle indigo/blue accents; polished cards, color-coded icons for the three requirement categories.
- Lucide icons (incl. logo); `lucide-react` sizing must use props/attributes, not Tailwind size classes (past bug).
- Error banner on generator page displays backend error messages; loading state animates through analysis steps.
- Results view includes Constraints, Deadlines, Responsibilities sections, each with supporting quote + "why" explanation, inline editable, per-section copy buttons.

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind; `@/` alias imports; shared header/footer.
- **Gemini integration:**
  - Edge Function `analyze-brief` uses Google Gen AI SDK **v3.9.0** against model **`gemini-3.5-flash-lite`** (replaced `gemini-2.5-flash` after 404; upgrade was needed for SDK compatibility). API key read server-side only.
  - Model name is configured in one backend location only.
  - New model intermittently returns temporary Google "high demand" errors → automatic retry with short waits, up to 4 attempts in backend; user sees error only if all retries fail.
  - Prompt enforces strict accuracy: confirmed = explicitly stated only; every supporting quote must be a verbatim substring of the original request; missing items get no quote; deliverables from confirmed requirements only; unresolved decisions marked "To be confirmed".
  - Server independently re-verifies each quote against the original request and drops non-matching requirements.
  - Error handling for invalid JSON, empty/oversized requests, missing key, rate limits, API failures — clear messages surfaced to frontend.
- Structured brief schema: `project_overview`, `confirmed_requirements`, `unclear_requirements`, `missing_information`, `constraints`, `deadlines`, `responsibilities`, `deliverables_checklist`, `prioritized_client_questions`; each requirement has `description`, `supporting_quote`, `explanation`.
- Frontend unchanged by model swap; `src/lib/analysis.ts` calls the endpoint; Results page, clipboard formatter, homepage icon map in place.
- No hardcoded sample results used as AI output.
- **Live backend verified:** bakery request test passed — correct confirmed/unclear/missing classification, verbatim quotes, "as soon as possible" flagged as vague urgent deadline, conservative deliverables checklist, no invented content. Known issue: ~1 in 3 requests still fail after retries due to Google capacity; retrying Generate Brief works.

## Open questions & assumptions

- Whether results should persist (localStorage/server) is undecided.
- 8,000-char limit is an assumed sensible cap; confirm with real client requests.
- Consider a paid-tier model variant if "high demand" failures become a recurring UX problem.