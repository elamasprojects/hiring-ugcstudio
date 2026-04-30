"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { QUIZ_QUESTIONS } from "@/lib/quiz-config";
import { cn } from "@/lib/utils";

export interface QuizAnswer {
  questionId: string;
  selected: string;
}

interface StepQuizProps {
  defaultAnswers: QuizAnswer[];
  onNext: (answers: QuizAnswer[]) => void;
  onBack: () => void;
}

export function StepQuiz({ defaultAnswers, onNext, onBack }: StepQuizProps) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const a of defaultAnswers) init[a.questionId] = a.selected;
    return init;
  });

  const total = QUIZ_QUESTIONS.length;
  const q = QUIZ_QUESTIONS[idx];
  const isLast = idx === total - 1;
  const allAnswered = useMemo(
    () => QUIZ_QUESTIONS.every((qq) => !!answers[qq.id]),
    [answers]
  );

  function pick(optionId: string) {
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
  }

  function handleNext() {
    if (!answers[q.id]) return;
    if (isLast) {
      const list: QuizAnswer[] = QUIZ_QUESTIONS.map((qq) => ({
        questionId: qq.id,
        selected: answers[qq.id] ?? "",
      }));
      onNext(list);
    } else {
      setIdx(idx + 1);
    }
  }

  function handleBack() {
    if (idx === 0) onBack();
    else setIdx(idx - 1);
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-50">
            Quiz técnico
          </h2>
          <span className="text-sm text-slate-400">
            {idx + 1} / {total}
          </span>
        </div>
        <p className="text-sm text-slate-400">
          {idx === 0
            ? "8 preguntas sobre stack UGC Studio (React, TypeScript, Postgres/Supabase, async, Tailwind). Una sola respuesta correcta por pregunta."
            : `Tema: ${q.topic}`}
        </p>
      </header>

      <div className="flex gap-1">
        {QUIZ_QUESTIONS.map((qq, i) => (
          <div
            key={qq.id}
            className={cn(
              "h-1 flex-1 rounded-full",
              answers[qq.id] && i !== idx
                ? "bg-brand-500/70"
                : i === idx
                  ? "bg-brand-500"
                  : "bg-white/10"
            )}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.18 }}
          className="space-y-5"
        >
          <div className="space-y-3">
            <span className="inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-slate-300 border border-white/10">
              {q.topic}
            </span>
            <p className="text-base text-slate-100 leading-relaxed">
              {q.question}
            </p>
            {q.code && (
              <pre className="rounded-lg border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-200 overflow-x-auto">
                <code>{q.code}</code>
              </pre>
            )}
          </div>

          <div className="space-y-2">
            {q.options.map((opt) => {
              const selected = answers[q.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => pick(opt.id)}
                  className={cn(
                    "group flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                    selected
                      ? "border-brand-500/60 bg-brand-500/10 text-slate-50"
                      : "border-white/10 bg-white/5 text-slate-200 hover:border-white/20 hover:bg-white/10"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border text-xs font-semibold uppercase",
                      selected
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-white/20 text-slate-400 group-hover:border-white/40"
                    )}
                  >
                    {selected ? <Check size={12} /> : opt.id}
                  </span>
                  <span className="leading-relaxed">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between pt-2">
        <Button type="button" variant="ghost" onClick={handleBack}>
          <ArrowLeft size={16} />
          {idx === 0 ? "Volver" : "Anterior"}
        </Button>
        <Button
          type="button"
          onClick={handleNext}
          disabled={!answers[q.id] || (isLast && !allAnswered)}
        >
          {isLast ? "Terminar quiz" : "Siguiente"}
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
