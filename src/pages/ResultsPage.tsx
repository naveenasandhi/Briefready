import {
  FileText,
  CheckCircle2,
  HelpCircle,
  AlertTriangle,
  Quote,
  ListChecks,
  MessageCircleQuestion,
  ClipboardCopy,
  RotateCcw,
} from 'lucide-react';
import type { BriefSectionData } from '@/types/brief';
import { Card, CopyButton, SectionHeader } from '@/components/ui/Primitives';
import { EditableList, EditableText } from '@/components/ui/Editable';
import { formatBriefForCopy } from '@/lib/clipboard';

interface ResultsPageProps {
  originalRequest: string;
  brief: BriefSectionData;
  onChangeBrief: (brief: BriefSectionData) => void;
  onChangeRequest: (request: string) => void;
  onReset: () => void;
}

export function ResultsPage({
  originalRequest,
  brief,
  onChangeBrief,
  onChangeRequest,
  onReset,
}: ResultsPageProps) {
  const update = <K extends keyof BriefSectionData>(field: K, value: BriefSectionData[K]) =>
    onChangeBrief({ ...brief, [field]: value });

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

        <Card className="border-l-4 border-l-emerald-400">
          <SectionHeader
            icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}
            title="Confirmed requirements"
            description="Clearly stated by the client — safe to commit to."
            action={
              <CopyButton
                text={brief.confirmedRequirements
                  .map((r) => `- ${r}`)
                  .join('\n')}
              />
            }
          />
          <div className="mt-4">
            <EditableList
              items={brief.confirmedRequirements}
              onChange={(items) => update('confirmedRequirements', items)}
              addLabel="Add"
            />
          </div>
        </Card>

        <Card className="border-l-4 border-l-amber-400">
          <SectionHeader
            icon={<HelpCircle className="h-5 w-5 text-amber-600" />}
            title="Unclear requirements"
            description="Mentioned but vague — refine before committing."
            action={
              <CopyButton
                text={brief.unclearRequirements.map((r) => `- ${r}`).join('\n')}
              />
            }
          />
          <div className="mt-4">
            <EditableList
              items={brief.unclearRequirements}
              onChange={(items) => update('unclearRequirements', items)}
              addLabel="Add"
            />
          </div>
        </Card>

        <Card className="border-l-4 border-l-rose-400">
          <SectionHeader
            icon={<AlertTriangle className="h-5 w-5 text-rose-600" />}
            title="Missing information"
            description="Never provided by the client — must be gathered."
            action={
              <CopyButton
                text={brief.missingInformation.map((r) => `- ${r}`).join('\n')}
              />
            }
          />
          <div className="mt-4">
            <EditableList
              items={brief.missingInformation}
              onChange={(items) => update('missingInformation', items)}
              addLabel="Add"
            />
          </div>
        </Card>

        <Card>
          <SectionHeader
            icon={<Quote className="h-5 w-5" />}
            title="Evidence phrases"
            description="Quotes from the original request backing the classification above."
            action={
              <CopyButton
                text={brief.evidencePhrases.map((r) => `- ${r}`).join('\n')}
              />
            }
          />
          <div className="mt-4">
            <EditableList
              items={brief.evidencePhrases}
              onChange={(items) => update('evidencePhrases', items)}
              addLabel="Add"
            />
          </div>
        </Card>

        <Card>
          <SectionHeader
            icon={<ListChecks className="h-5 w-5" />}
            title="Deliverables checklist"
            description="Concrete outputs the project must produce."
            action={
              <CopyButton
                text={brief.deliverables.map((r) => `- ${r}`).join('\n')}
              />
            }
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
                text={brief.clientQuestions
                  .map((q, i) => `${i + 1}. ${q}`)
                  .join('\n')}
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
