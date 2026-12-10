# Project memory

## Product intent & audience

- **BRIEFREADY** – Evidence-Based Project Brief Generator; Vite + React SPA + Supabase Edge Function backend.
- Audience: freelancers/agencies who paste a client request and get a structured brief with Confirmed / Unclear / Missing requirements, evidence quotes, overview, deliverables checklist, prioritized questions.
- Now a live AI product: Gemini-backed analysis engine is wired end to end; user must supply their own `GEMINI_API_KEY` as a Supabase Edge Function secret.

## Brand personality & voice

- Professional, modern SaaS tone; honest about MVP limitations; clear plain-language error messages rather than fake output.

## Visual design & UX direction

- Clean white base with subtle indigo/blue accents; polished cards, color-coded icons for the three requirement categories.
- Lucide icons (incl. logo); `lucide-react` sizing must use props/attributes, not Tailwind size classes (past bug).
- Error banner on generator page displays backend error messages; loading state animates through analysis steps.
- Results view includes Constraints, Deadlines, Responsibilities sections, each with supporting quote + "why" explanation, inline editable, per-section copy buttons.

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind; `@/` alias imports; shared header/footer.
- **Gemini integration (implemented):**
  - Supabase Edge Function `analyze-brief` calls official Google Gen AI SDK against `gemini-2.5-flash`; API key read server-side from `GEMINI_API_KEY` only.
  - Prompt enforces strict accuracy: confirmed = explicitly stated only; every supporting quote must be a verbatim substring of the original request; missing items get no quote; deliverables built from confirmed requirements only; unresolved decisions marked "To be confirmed".
  - Server independently re-verifies each quote against the original request and drops non-matching requirements (defense against invented evidence).
  - Error handling for invalid JSON, empty/oversized requests, missing key, rate limits, API failures — clear messages surfaced to frontend.
- Structured brief schema: `project_overview`, `confirmed_requirements`, `unclear_requirements`, `missing_information`, `constraints`, `deadlines`, `responsibilities`, `deliverables_checklist`, `prioritized_client_questions`; each requirement has `description`, `supporting_quote`, `explanation`.
- Frontend: types updated for richer requirement objects; `src/lib/analysis.ts` calls the endpoint (was the stub connection point); Results page, clipboard formatter, and homepage icon map (icon names) updated.
- No hardcoded sample results used as AI output.
- Test path: bakery request ("…work on mobile. I need it as soon as possible.") — expect "as soon as possible" as unclear deadline + prioritized question; no invented pages/payments/prices/dates.

## Open questions & assumptions

- `GEMINI_API_KEY` not yet set by user (endpoint currently returns "key not configured"); live AI output not yet verified with real key.
- Whether results should persist (localStorage/server) is undecided.
- 8,000-char limit is an assumed sensible cap; confirm with real client requests.