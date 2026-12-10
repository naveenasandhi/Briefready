import { useRef, useState } from 'react';
import { Trash2, Sparkles, Loader2, AlertCircle } from 'lucide-react';

const MAX_CHARS = 8000;

interface GeneratorPageProps {
  request: string;
  onChangeRequest: (value: string) => void;
  onGenerate: (request: string) => void;
  isGenerating: boolean;
  error: string | null;
}

export function GeneratorPage({
  request,
  onChangeRequest,
  onGenerate,
  isGenerating,
  error,
}: GeneratorPageProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [touched, setTouched] = useState(false);

  const charCount = request.length;
  const overLimit = charCount > MAX_CHARS;
  const isEmpty = charCount === 0;

  const handleClear = () => {
    onChangeRequest('');
    setTouched(false);
    textareaRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (isEmpty || overLimit || isGenerating) return;
    onGenerate(request);
  };

  return (
    <main id="generator" className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Brief Generator
        </h1>
        <p className="mt-2 text-base leading-relaxed text-slate-600">
          Paste the client's request exactly as you received it — email, chat
          message, call notes, anything. The more original wording, the better the
          evidence.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor="client-request"
            className="text-sm font-semibold text-slate-900"
          >
            Client request
          </label>
          <button
            type="button"
            onClick={handleClear}
            disabled={isEmpty || isGenerating}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear input
          </button>
        </div>

        <textarea
          id="client-request"
          ref={textareaRef}
          value={request}
          onChange={(e) => onChangeRequest(e.target.value)}
          rows={10}
          disabled={isGenerating}
          placeholder="e.g. Hi! We need a website for our bakery, maybe with online orders? Budget is whatever makes sense. Could you also fix our email? Thanks!"
          className={`mt-3 w-full resize-y rounded-xl border bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700 transition-colors placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 disabled:opacity-60 ${
            (touched && isEmpty) || overLimit
              ? 'border-rose-300 focus:ring-rose-100'
              : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-100'
          }`}
          aria-invalid={(touched && isEmpty) || overLimit}
          aria-describedby="char-counter"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p
            id="char-counter"
            className={`text-xs tabular-nums ${
              overLimit ? 'font-semibold text-rose-600' : 'text-slate-400'
            }`}
          >
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
            {overLimit ? ` — trim ${charCount - MAX_CHARS} characters` : ''}
          </p>
          {touched && isEmpty && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              Please paste a client request first.
            </p>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isGenerating || isEmpty || overLimit}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyzing request…
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Generate Brief
            </>
          )}
        </button>
      </form>

      {isGenerating && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6"
        >
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
            <p className="text-sm font-semibold text-indigo-900">
              Reading the request and classifying every requirement…
            </p>
          </div>
          <div className="mt-4 space-y-2.5" aria-hidden>
            {[
              'Confirmed — solid, clearly stated requirements',
              'Unclear — vague or ambiguous wording',
              'Missing — essential gaps in the request',
              'Collecting evidence phrases and drafting questions',
            ].map((label, i) => (
              <div key={label} className="flex items-center gap-3">
                <span
                  className="h-2 w-2 animate-pulse rounded-full bg-indigo-400"
                  style={{ animationDelay: `${i * 250}ms` }}
                />
                <span className="text-sm text-indigo-800/80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
