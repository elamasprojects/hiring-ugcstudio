"use client";

import { useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Footer } from "./step-personal";
import { cvSchema } from "@/lib/validation";

interface StepCvProps {
  defaultFile: File | null;
  onNext: (file: File) => void;
  onBack: () => void;
}

const ACCEPT =
  "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function StepCv({ defaultFile, onNext, onBack }: StepCvProps) {
  const [file, setFile] = useState<File | null>(defaultFile);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function setAndValidate(f: File | null) {
    if (!f) {
      setFile(null);
      setError(null);
      return;
    }
    const result = cvSchema.shape.cv_file.safeParse(f);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Archivo inválido");
      setFile(null);
    } else {
      setFile(f);
      setError(null);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("Subí tu CV (PDF, DOC o DOCX)");
      return;
    }
    onNext(file);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-slate-50">Tu CV</h2>
        <p className="text-sm text-slate-400">
          PDF, DOC o DOCX, máximo 10MB. No lo compartimos públicamente.
        </p>
      </header>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) setAndValidate(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
          dragOver
            ? "border-brand-500/60 bg-brand-500/10"
            : error
              ? "border-red-500/60 bg-red-500/5"
              : "border-white/15 bg-white/5 hover:border-brand-500/40 hover:bg-white/10"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          onChange={(e) => setAndValidate(e.target.files?.[0] ?? null)}
        />
        {file ? (
          <div className="flex items-center justify-center gap-3 text-slate-200">
            <FileText className="text-brand-500" size={28} />
            <div className="text-left">
              <div className="font-medium text-sm break-all">{file.name}</div>
              <div className="text-xs text-slate-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAndValidate(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="ml-2 rounded p-1 text-slate-400 hover:bg-white/10 hover:text-slate-100"
              aria-label="Quitar archivo"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <Upload className="mx-auto text-slate-400" size={28} />
            <div className="text-sm text-slate-300">
              Arrastrá tu CV o <span className="text-brand-400 underline">elegí archivo</span>
            </div>
            <div className="text-xs text-slate-500">PDF, DOC, DOCX · ≤ 10MB</div>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <Footer onBack={onBack} disableNext={!file} />
    </form>
  );
}
