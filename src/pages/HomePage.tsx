import { ArrowRight, CheckCircle2, HelpCircle, AlertTriangle, Sparkles, FileText, ShieldCheck } from 'lucide-react';
import { CATEGORY_META } from '@/types/brief';

const CATEGORY_ICONS: Record<'check' | 'help' | 'alert', typeof CheckCircle2> = {
  check: CheckCircle2,
  help: HelpCircle,
  alert: AlertTriangle,
} as const;

const CATEGORY_COLORS: Record<'confirmed' | 'unclear' | 'missing', string> = {
  confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-600',
  unclear: 'border-amber-200 bg-amber-50 text-amber-600',
  missing: 'border-rose-200 bg-rose-50 text-rose-600',
};

export function HomePage({ onStart }: { onStart: () => void }) {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-50/80 via-white to-white"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 sm:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Evidence-based briefs from messy client requests
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Turn vague client requests into a{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                ready-to-sign brief
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Paste the raw request. BRIEFREADY separates what the client actually
              said from what is unclear or missing, backs every requirement with
              evidence, and hands you an editable, copy-ready project brief.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:w-auto"
              >
                Create Project Brief
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Analysis runs securely on the server — your Gemini API key is never exposed.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {(
              ['confirmed', 'unclear', 'missing'] as Array<'confirmed' | 'unclear' | 'missing'>
            ).map((key) => {
              const meta = CATEGORY_META[key];
              const Icon = CATEGORY_ICONS[meta.icon as 'check' | 'help' | 'alert'];
              return (
                <div
                  key={key}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${CATEGORY_COLORS[key]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-base font-semibold text-slate-900">
                    {meta.label}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {meta.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: FileText,
                title: 'Structured output',
                text: 'Overview, deliverables checklist and prioritized questions — all editable.',
              },
              {
                icon: ShieldCheck,
                title: 'Evidence first',
                text: 'Every requirement traces back to a phrase in the original request.',
              },
              {
                icon: ArrowRight,
                title: 'Copy and go',
                text: 'Copy any section or the whole brief with one click, then reset for the next client.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3 px-2 py-2">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                  <p className="mt-0.5 text-sm text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
