# Project memory

## Product intent & audience

- **BRIEFREADY** – Evidence-Based Project Brief Generator; hackathon MVP, real app (not a landing page).
- Audience: freelancers/agencies who paste a client request and get a structured brief with Confirmed / Unclear / Missing requirements, evidence phrases, overview, deliverables checklist, prioritized questions.
- Stage 1 is frontend structure + reusable components only; AI analysis intentionally not faked — placeholder shows a clear "not connected yet" message. Next stage: secure server-side Gemini API.

## Brand personality & voice

- Professional, modern SaaS tone; honest about MVP limitations (no fake AI output).

## Visual design & UX direction

- Clean white base with subtle indigo/blue accents; polished cards, color-coded icons for the three requirement categories.
- Readable typography, accessible buttons, responsive layouts throughout.
- Lucide icons (incl. logo); `lucide-react` icon sizing must use props/attributes, not Tailwind size classes (a size-class icon bug was already caught).

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind; modules imported via `@/` alias (global instruction).
- Key implementation points:
  - Analysis call isolated in `src/lib/analysis.ts` as the single stub/connection point for future Gemini integration.
  - Character counter with 8,000-char limit; Generate button disabled until input valid; Clear input button; animated loading state showing analysis steps.
  - Results page: editable inline sections (original request, overview, confirmed/unclear/missing, evidence phrases, deliverables checklist, prioritized questions), per-section copy buttons, "Copy full brief", and "New request" reset action.
- Shared header/footer components; page title updated to BRIEFREADY.

## Open questions & assumptions

- Gemini integration details (server endpoint, auth, prompt shape) deferred to next stage; `analysis.ts` stub contract not yet finalized.
- Whether results should persist (localStorage/server) is undecided.
- 8,000-char limit is an assumed sensible cap; confirm with real client requests.