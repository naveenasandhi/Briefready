import {
  FileText,
  CheckCircle2,
  HelpCircle,
  AlertTriangle,
  Scale,
  Clock,
  Users,
  ListChecks,
  MessageCircleQuestion,
  Quote,
  RotateCcw,
  RefreshCw,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { BriefSectionData, Requirement } from '@/types/brief';
import { Card, CopyButton, SectionHeader } from '@/components/ui/Primitives';
import { EditableList, EditableText } from '@/components/ui/Editable';
import { formatBriefForCopy } from '@/lib/clipboard';

interface ResultsPageProps {
  originalRequest: string;
  brief: BriefSectionData;
  onChangeBrief: (brief: BriefSectionData) => void;
  onChangeRequest: (request: string) => void;
  onReset: () => void;
  onReanalyze: (request: string) => Promise<void>;
}

function requirementToText(items: Requirement[]): string {
  return items
    .map((r) =>
      r.supporting_quote
        ? `- ${r.description}\n  Evidence: "${r.supporting_quote}"`
        : `- ${r.description}`,
    )
    .join('\n');
}

function RequirementCard({
  icon,
  colorClass,
  title,
  description,
  emptyMessage,
  items,
  onChange,
}: {
  icon: React.ReactNode;
  colorClass: string;
  title: string;
  description: string;
  emptyMessage: string;
  items: Requirement[];
  onChange: (items: Requirement[]) => void;
}) {
  return (
    <Card className={colorClass}>
      <SectionHeader
        icon={icon}
        title={title}
        description={description}
        action={<CopyButton text={requirementToText(items)} />}
      />
      {items.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-500">
          {emptyMessage}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li
              key={index}
              className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3"
            >
              <EditableText
                value={item.description}
                onChange={(value) => {
                  const next = [...items];
                  next[index] = { ...item, description: value };
                  onChange(next);
                }}
                rows={1}
                placeholder="Requirement description…"
              />
              {item.supporting_quote && (
                <div className="mt-2 rounded-lg border-l-2 border-indigo-300 bg-white px-3 py-2">
                  <div className="flex items-start gap-2">
                    <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                    <p className="text-xs italic leading-relaxed text-slate-600">
                      “{item.supporting_quote}”
                    </p>
                  </div>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">
                    Original evidence from client request
                  </p>
                </div>
              )}
              {item.explanation && (
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  <span className="font-medium text-slate-600">Why:</span>{' '}
                  {item.explanation}
                </p>
              )}
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
                className="mt-2 text-xs font-medium text-slate-400 transition-colors hover:text-rose-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function ResultsPage({
  originalRequest,
  brief,
  onChangeBrief,
  onChangeRequest,
  onReset,
  onReanalyze,
}: ResultsPageProps) {
  const update = <K extends keyof BriefSectionData>(field: K, value: BriefSectionData[K]) =>
    onChangeBrief({ ...brief, [field]: value });

  const analyzedRequestRef = useRef(originalRequest);
  const [requestChanged, setRequestChanged] = useState(false);
  const [isReanalyzing, setIsReanalyzing] = useState(false);
  const [reanalyzeError, setReanalyzeError] = useState<string | null>(null);

  useEffect(() => {
    setRequestChanged(originalRequest.trim() !== analyzedRequestRef.current.trim());
  }, [originalRequest]);

  const handleReanalyze = async () => {
    setIsReanalyzing(true);
    setReanalyzeError(null);
    try {
      await onReanalyze(originalRequest);
      analyzedRequestRef.current = originalRequest;
      setRequestChanged(false);
    } catch (err) {
      setReanalyzeError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while re-analyzing the request.',
      );
    } finally {
      setIsReanalyzing(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Start a new request? The current brief will be cleared.')) {
      onReset();
    }
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Generated Brief
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            Every section below is editable. Adjust the wording, remove noise,
            then copy what you need.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton
            text={formatBriefForCopy(originalRequest, brief)}
            label="Copy full brief"
            className="px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <RotateCcw className="h-4 w-4" />
            New request
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <Card>
          <SectionHeader
            icon={<FileText className="h-5 w-5" />}
            title="Original client request"
            description="The raw input this brief is based on. Edit to correct a pasting mistake."
            action={<CopyButton text={originalRequest} />}
          />
          <div className="mt-4">
            <EditableText
              value={originalRequest}
              onChange={onChangeRequest}
              rows={5}
              placeholder="Original client request…"
            />
          </div>
          {requestChanged && !isReanalyzing && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-sm text-amber-800">
                The request was changed after analysis. The brief below reflects
                the earlier version until you re-analyze.
              </p>
              <button
                type="button"
                onClick={handleReanalyze}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <RefreshCw className="h-4 w-4" />
                Re-analyze request
              </button>
            </div>
          )}
          {isReanalyzing && (
            <div
              role="status"
              aria-live="polite"
              className="mt-3 flex items-center gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-800"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              Re-analyzing the updated request… the current brief stays visible until the new one is ready.
            </div>
          )}
          {reanalyzeError && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{reanalyzeError} The existing brief is unchanged — you can try again.</span>
            </div>
          )}
        </Card>

        <Card>
          <SectionHeader
            icon={<FileText className="h-5 w-5" />}
            title="Project overview"
            description="A short summary of what the project is and why the client wants it."
            action={<CopyButton text={brief.projectOverview} />}
          />
          <div className="mt-4">
            <EditableText
              value={brief.projectOverview}
              onChange={(value) => update('projectOverview', value)}
              rows={4}
              placeholder="Project overview…"
            />
          </div>
        </Card>

        <RequirementCard
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}
          colorClass="border-l-4 border-l-emerald-400"
          title="Confirmed requirements"
          description="Clearly stated by the client — safe to commit to."
          emptyMessage="No confirmed requirements were identified. The client has not explicitly stated any concrete, actionable requirements in the request."
          items={brief.confirmedRequirements}
          onChange={(items) => update('confirmedRequirements', items)}
        />

        <RequirementCard
          icon={<HelpCircle className="h-5 w-5 text-amber-600" />}
          colorClass="border-l-4 border-l-amber-400"
          title="Unclear requirements"
          description="Mentioned but vague — refine before committing."
          emptyMessage="No unclear requirements were identified. Everything the client mentioned is either explicit or entirely absent."
          items={brief.unclearRequirements}
          onChange={(items) => update('unclearRequirements', items)}
        />

        <RequirementCard
          icon={<AlertTriangle className="h-5 w-5 text-rose-600" />}
          colorClass="border-l-4 border-l-rose-400"
          title="Missing information"
          description="Never provided by the client — must be gathered."
          emptyMessage="No missing information was identified — the request appears to cover the essential project details."
          items={brief.missingInformation}
          onChange={(items) => update('missingInformation', items)}
        />

        <RequirementCard
          icon={<Scale className="h-5 w-5 text-indigo-600" />}
          colorClass=""
          title="Constraints"
          description="Stated limitations — budget, technology, scope, style."
          emptyMessage="No constraints were identified. The client has not stated any specific limitations or restrictions."
          items={brief.constraints}
          onChange={(items) => update('constraints', items)}
        />

        <RequirementCard
          icon={<Clock className="h-5 w-5 text-sky-600" />}
          colorClass=""
          title="Deadlines"
          description="Anything the request says about timing or urgency."
          emptyMessage="No deadlines were identified. The client has not mentioned any timing, dates, or urgency."
          items={brief.deadlines}
          onChange={(items) => update('deadlines', items)}
        />

        <RequirementCard
          icon={<Users className="h-5 w-5 text-teal-600" />}
          colorClass=""
          title="Responsibilities"
          description="Who does what — client tasks versus yours."
          emptyMessage="No responsibilities were identified. Who does what is not stated in the request and needs clarification with the client."
          items={brief.responsibilities}
          onChange={(items) => update('responsibilities', items)}
        />

        <Card>
          <SectionHeader
            icon={<ListChecks className="h-5 w-5" />}
            title="Deliverables checklist"
            description="Concrete outputs the project must produce, derived from confirmed requirements. Unresolved items are marked 'To be confirmed'."
            action={<CopyButton text={brief.deliverables.map((r) => `- ${r}`).join('\n')} />}
          />
          <div className="mt-4">
            <EditableList
              items={brief.deliverables}
              onChange={(items) => update('deliverables', items)}
              addLabel="Add"
            />
          </div>
        </Card>

        <Card>
          <SectionHeader
            icon={<MessageCircleQuestion className="h-5 w-5" />}
            title="Prioritized client questions"
            description="Ask these first — ordered by how much they unblock the project."
            action={
              <CopyButton
                text={brief.clientQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}
              />
            }
          />
          <div className="mt-4">
            <EditableList
              items={brief.clientQuestions}
              onChange={(items) => update('clientQuestions', items)}
              addLabel="Add"
              ordered
            />
          </div>
        </Card>
      </div>
    </main>
  );
}
