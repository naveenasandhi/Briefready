import { FileText } from 'lucide-react';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-sm">
        <FileText className="h-5 w-5" strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="text-lg font-bold tracking-tight text-slate-900">
          BRIEF<span className="text-indigo-600">READY</span>
        </span>
      )}
    </span>
  );
}
