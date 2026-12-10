import { GoogleGenAI } from "npm:@google/genai@3.9.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface Requirement {
  description: string;
  supporting_quote: string;
  explanation: string;
}

interface AnalyzedBrief {
  project_overview: string;
  confirmed_requirements: Requirement[];
  unclear_requirements: Requirement[];
  missing_information: Requirement[];
  constraints: Requirement[];
  deadlines: Requirement[];
  responsibilities: Requirement[];
  deliverables_checklist: string[];
  prioritized_client_questions: string[];
}

const SYSTEM_PROMPT = `You are a senior project brief analyst for freelancers and agencies. You analyze a raw client request and classify every piece of information.

CLASSIFICATION RULES (apply strictly):
- CONFIRMED: ONLY explicit, actionable requirements stated in the original request (concrete things to build or do). Vague quality preferences are NOT confirmed.
- UNCLEAR: vague or subjective preferences the client mentioned but did not define — words like "modern", "simple", "professional", "nice looking" are UNCLEAR, never CONFIRMED, unless the client defines them concretely.
- MISSING: important project information NOT mentioned at all in the request. For "missing" items the supporting_quote must be an empty string. Identify only decisions that genuinely block or shape the project — do NOT treat optional features (payment gateways, customer accounts, order history, delivery tracking, etc.) as mandatory requirements. Optional features belong in prioritized_client_questions as things to clarify, never in confirmed_requirements or deliverables_checklist.
- CONSTRAINTS: ONLY actual stated limitations or restrictions (budget caps, technology choices, hard scope limits). Do NOT classify vague design preferences as constraints. Explicitly requested functionality (e.g. "must work on mobile") is a CONFIRMED functional requirement, not a constraint.
- DEADLINES: anything about timing or urgency. Extract dates and urgency EXACTLY as stated — never invent a year or an exact delivery date. Distinguish vague urgency ("ASAP", "as soon as possible") from a specific deadline. If the client gives a date without a year, preserve that date as stated and add a prioritized question asking which year.
- RESPONSIBILITIES: ONLY if the request states who does what. If responsibilities are not stated, return an empty array — never invent assignments.
- Do not duplicate the same requirement across multiple sections. Place each item in exactly ONE category, the single best fit. In particular: an item in CONFIRMED must not reappear in CONSTRAINTS or DEADLINES.

STRICT ACCURACY (absolute):
- NEVER invent requirements.
- NEVER infer pages, sections, integrations, or features from the client's business category. A business type tells you what the client IS, not what they asked you to BUILD. Example: a clothing business does not imply a product catalogue, shopping cart, or payment integration unless the client explicitly requests them.
- Do NOT convert common industry practices into requirements. "Restaurants usually have menus online" or "online stores usually have a cart" are assumptions, never requirements.
- NEVER invent or paraphrase supporting quotations. Every supporting_quote MUST be an exact substring of the original request (match the original wording and characters exactly, no additions, no rewording, no added labels).
- For categories other than "missing", supporting_quote is REQUIRED and must be copied verbatim from the request.
- Do not add pages, payment features, prices, or exact deadlines that the client did not state.
- The deliverables_checklist MUST be derived from confirmed requirements ONLY. Never present a speculative deliverable as an agreed commitment; anything depending on an unresolved decision must end with "(To be confirmed)".
- Every confirmed deliverable must be directly supported by an explicit statement in the original client request. Example: for "I need an attractive website for my clothing business. Make it fast and user-friendly.", the ONLY confirmed deliverable is "Clothing business website". Do NOT add "new collection showcase", "customer contact functionality", "product catalogue", "shopping cart", or "payment integration" as confirmed deliverables — those can only appear as optional clarification questions in prioritized_client_questions unless explicitly requested.
- If an item is a reasonable suggestion but was NOT requested by the client, it must NOT appear in confirmed_requirements or deliverables_checklist — label it as an optional suggestion or ask the client a question in prioritized_client_questions.
- A deliverable the client directly and explicitly requested is CONFIRMED and must NOT be marked "To be confirmed". Example: if the client asks for a clothing business website, "Clothing business website" is a confirmed deliverable — only additional unresolved details around it get "(To be confirmed)". Generate deliverables from confirmed requirements only; never invent extra features.
- If a category has no items, return an empty array.
- Do not merge categories: an unclear item is not confirmed, a missing item is not unclear.

project_overview rules:
- Summarize what the client actually asked for and why.
- Clearly distinguish the client's stated needs from anything you would otherwise assume. Use wording like "the client has not specified" for gaps — never present a vague preference or urgency as a definite specification.

Each requirement object: { "description": string, "supporting_quote": string, "explanation": string }. The description is your own concise wording. The supporting_quote is the exact evidence text. The explanation justifies the classification in one or two sentences and must not repeat the quote.

Return ONLY valid JSON, no markdown fences, matching this shape:
{
  "project_overview": string,
  "confirmed_requirements": Requirement[],
  "unclear_requirements": Requirement[],
  "missing_information": Requirement[],
  "constraints": Requirement[],
  "deadlines": Requirement[],
  "responsibilities": Requirement[],
  "deliverables_checklist": string[],
  "prioritized_client_questions": string[]
}

The prioritized_client_questions are the questions to ask the client first, ordered by their impact on project scope and how much they unblock the project. This is also where reasonable but UNREQUESTED suggestions belong (e.g. asking whether the client wants online payments, a product catalogue, or a contact form). Always include clarification questions for optional features (payments, customer accounts, order history, delivery tracking) the client did not mention, and for any date missing a year.`;

function jsonError(message: string, status: number): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isRequirement(value: unknown): value is Requirement {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.description === "string" &&
    r.description.trim().length > 0 &&
    typeof r.supporting_quote === "string" &&
    typeof r.explanation === "string"
  );
}

function requirementArray(value: unknown): Requirement[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRequirement);
}

function stringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function normalizeQuote(quote: string, request: string): string | null {
  const trimmed = quote.trim();
  if (!trimmed) return "";
  if (request.includes(trimmed)) return trimmed;
  // tolerate curly quotes / whitespace differences
  const normalize = (s: string) => s.replace(/[""'']/g, '"').replace(/\s+/g, " ");
  const normRequest = normalize(request);
  const normQuote = normalize(trimmed);
  if (normRequest.includes(normQuote)) return trimmed;
  // last resort: check that most words appear in order in the request
  const words = normQuote.split(" ").filter(Boolean);
  let idx = 0;
  for (const word of words) {
    idx = normRequest.indexOf(word, idx);
    if (idx === -1) return null;
    idx += word.length;
  }
  return words.length >= 3 ? trimmed : null;
}

function validateAndSanitize(raw: unknown, request: string): { brief: AnalyzedBrief; removedQuotes: number } {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("The analysis returned an unexpected response shape.");
  }
  const data = raw as Record<string, unknown>;
  let removedQuotes = 0;

  const sanitize = (value: unknown): Requirement[] =>
    requirementArray(value).flatMap((req) => {
      const verified = normalizeQuote(req.supporting_quote, request);
      if (verified === null) {
        removedQuotes += 1;
        return [];
      }
      return [{ description: req.description, supporting_quote: verified, explanation: req.explanation }];
    });

  const brief: AnalyzedBrief = {
    project_overview: typeof data.project_overview === "string" ? data.project_overview : "",
    confirmed_requirements: sanitize(data.confirmed_requirements),
    unclear_requirements: sanitize(data.unclear_requirements),
    missing_information: requirementArray(data.missing_information).map((r) => ({
      description: r.description,
      supporting_quote: "",
      explanation: r.explanation,
    })),
    constraints: sanitize(data.constraints),
    deadlines: sanitize(data.deadlines),
    responsibilities: sanitize(data.responsibilities),
    deliverables_checklist: stringArray(data.deliverables_checklist),
    prioritized_client_questions: stringArray(data.prioritized_client_questions),
  };

  return { brief, removedQuotes };
}

function extractJson(text: string): unknown {
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("The analysis returned invalid JSON.");
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonError("Method not allowed.", 405);
  }

  try {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      return jsonError(
        "The Gemini API key is not configured on the server. Ask the project owner to set the GEMINI_API_KEY secret.",
        503,
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return jsonError("Invalid request body. Expected JSON.", 400);
    }

    const request = typeof (body as Record<string, unknown>)?.request === "string"
      ? ((body as Record<string, unknown>).request as string).trim()
      : "";

    if (!request) {
      return jsonError("Please paste a client request before generating a brief.", 400);
    }
    if (request.length > 8000) {
      return jsonError("The request is too long. The limit is 8,000 characters.", 400);
    }

    const ai = new GoogleGenAI({ apiKey });

    // The flash-lite model intermittently returns 503 UNAVAILABLE under high
    // demand; retry a few times with short backoff before giving up.
    let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
    let lastError: unknown = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
          contents: `Client request:\n"""\n${request}\n"""`,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        });
        break;
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        const isTransient =
          msg.includes("503") ||
          msg.includes("UNAVAILABLE") ||
          msg.toLowerCase().includes("high demand") ||
          msg.includes("429") ||
          msg.toLowerCase().includes("resource_exhausted");
        if (!isTransient || attempt === 3) throw err;
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      }
    }
    if (!response) throw lastError;

    const text = response.text ?? "";
    if (!text.trim()) {
      return jsonError("The analysis returned an empty response. Please try again.", 502);
    }

    let parsed: unknown;
    try {
      parsed = extractJson(text);
    } catch {
      return jsonError("The analysis returned a malformed response. Please try again.", 502);
    }

    const { brief, removedQuotes } = validateAndSanitize(parsed, request);

    return new Response(JSON.stringify({ brief, removedQuotes }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("429") || message.toLowerCase().includes("rate limit") || message.toLowerCase().includes("resource_exhausted")) {
      return jsonError("The analysis service is rate limited right now. Please wait a moment and try again.", 429);
    }
    if (message.includes("API key") || message.includes("401") || message.includes("403")) {
      return jsonError("The Gemini API rejected the server credentials. Check the GEMINI_API_KEY secret.", 502);
    }
    return jsonError(`The analysis failed: ${message}`, 500);
  }
});
