import { useEffect, useRef, useState } from 'react';

interface EditableListProps {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  addLabel?: string;
  ordered?: boolean;
}

export function EditableList({
  items,
  onChange,
  placeholder = 'Add an item…',
  addLabel = 'Add item',
  ordered = false,
}: EditableListProps) {
  const [draft, setDraft] = useState('');

  const addItem = () => {
    const value = draft.trim();
    if (!value) return;
    onChange([...items, value]);
    setDraft('');
  };

  const updateItem = (index: number, value: string) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="group flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 transition-colors focus-within:border-indigo-300 focus-within:bg-white hover:border-indigo-200"
          >
            <span className="mt-2 select-none text-xs font-semibold text-indigo-500">
              {ordered ? `${index + 1}.` : '•'}
            </span>
            <textarea
              value={item}
              onChange={(e) => updateItem(index, e.target.value)}
              rows={1}
              aria-label={`Edit item ${index + 1}`}
              className="w-full resize-y border-0 bg-transparent p-0 text-sm leading-relaxed text-slate-700 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              aria-label={`Remove item ${index + 1}`}
              className="mt-1 rounded p-1 text-slate-300 transition-colors hover:bg-rose-50 hover:text-rose-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400"
            >
              <span aria-hidden className="text-sm leading-none font-bold">
                ×
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
        <button
          type="button"
          onClick={addItem}
          className="shrink-0 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          {addLabel}
        </button>
      </div>
    </div>
  );
}

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function EditableText({
  value,
  onChange,
  placeholder = 'Write here…',
  rows = 4,
}: EditableTextProps) {
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || focused) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [value, focused]);

  return (
    <textarea
      ref={ref}
      value={value}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      placeholder={placeholder}
      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm leading-relaxed text-slate-700 transition-colors placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
    />
  );
}
