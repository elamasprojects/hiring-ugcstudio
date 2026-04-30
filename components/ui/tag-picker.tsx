"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TagPickerProps {
  value: string[];
  onChange: (next: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  invalid?: boolean;
}

export function TagPicker({
  value,
  onChange,
  suggestions = [],
  placeholder = "Agregar...",
  invalid,
}: TagPickerProps) {
  const [draft, setDraft] = useState("");

  function add(tag: string) {
    const t = tag.trim();
    if (!t) return;
    if (value.some((v) => v.toLowerCase() === t.toLowerCase())) return;
    onChange([...value, t]);
    setDraft("");
  }

  function remove(tag: string) {
    onChange(value.filter((v) => v !== tag));
  }

  const remainingSuggestions = suggestions.filter(
    (s) => !value.some((v) => v.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "flex flex-wrap gap-2 rounded-lg border bg-white/5 p-2",
          invalid ? "border-red-500/60" : "border-white/10"
        )}
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-md bg-brand-500/15 px-2 py-1 text-xs text-brand-300 border border-brand-500/30"
          >
            {tag}
            <button
              type="button"
              onClick={() => remove(tag)}
              aria-label={`Quitar ${tag}`}
              className="text-brand-300/70 hover:text-white"
            >
              <X size={12} />
            </button>
          </span>
        ))}
        <div className="flex flex-1 items-center gap-1 min-w-[120px]">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                add(draft);
              } else if (e.key === "Backspace" && !draft && value.length > 0) {
                remove(value[value.length - 1]);
              }
            }}
            placeholder={value.length === 0 ? placeholder : ""}
            className="flex-1 bg-transparent px-1 py-1 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          {draft && (
            <button
              type="button"
              onClick={() => add(draft)}
              className="rounded p-1 text-brand-400 hover:bg-brand-500/10"
              aria-label="Agregar tag"
            >
              <Plus size={14} />
            </button>
          )}
        </div>
      </div>

      {remainingSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          <span className="text-xs text-slate-500 self-center mr-1">
            Sugerencias:
          </span>
          {remainingSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300 transition-colors hover:border-brand-500/40 hover:text-brand-300"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
