"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Mic } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { problemsSchema, type ProblemsForm } from "@/lib/validation";
import { PROBLEM_CASES } from "@/lib/problem-cases";
import { Field, Footer } from "./step-personal";

interface StepProblemsProps {
  defaultValues: Partial<ProblemsForm>;
  onNext: (values: ProblemsForm) => void;
  onBack: () => void;
}

export function StepProblems({ defaultValues, onNext, onBack }: StepProblemsProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProblemsForm>({
    resolver: zodResolver(problemsSchema),
    defaultValues: {
      problem_one_answer: defaultValues.problem_one_answer ?? "",
      problem_two_answer: defaultValues.problem_two_answer ?? "",
    },
  });

  const oneValue = useWatch({ control, name: "problem_one_answer" });
  const twoValue = useWatch({ control, name: "problem_two_answer" });
  const oneLen = oneValue?.length ?? 0;
  const twoLen = twoValue?.length ?? 0;

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-slate-50">
          Problemas reales
        </h2>
        <p className="text-sm text-slate-400">
          Estos son <strong className="text-slate-200">errores reales</strong>{" "}
          que tuvimos en producción. No buscamos la respuesta perfecta — queremos
          entender cómo razonás. Sé claro y conciso.
        </p>
      </header>

      <div className="flex items-start gap-3 rounded-xl border border-brand-500/30 bg-brand-500/5 p-4">
        <Mic className="mt-0.5 flex-none text-brand-400" size={18} />
        <p className="text-sm text-slate-300 leading-relaxed">
          <span className="font-semibold text-brand-400">TIP:</span> Para
          ahorrar tiempo existe una app muy buena que te permite dictar sólo
          apretando{" "}
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[11px] font-mono text-slate-200">
            ctrl + windows
          </kbd>
          . Se llama{" "}
          <a
            href="https://wisprflow.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-400 underline underline-offset-2 hover:text-brand-300"
          >
            Wispr Flow
          </a>
          . (No nos pagan un centavo pero la uso a diario, es realmente muy
          buena.)
        </p>
      </div>

      <ProblemBlock
        case_={PROBLEM_CASES[0]}
        register={register("problem_one_answer")}
        invalid={!!errors.problem_one_answer}
        error={errors.problem_one_answer?.message}
        currentLength={oneLen}
      />

      <ProblemBlock
        case_={PROBLEM_CASES[1]}
        register={register("problem_two_answer")}
        invalid={!!errors.problem_two_answer}
        error={errors.problem_two_answer?.message}
        currentLength={twoLen}
      />

      <Footer onBack={onBack} />
    </form>
  );
}

function ProblemBlock({
  case_,
  register,
  invalid,
  error,
  currentLength,
}: {
  case_: (typeof PROBLEM_CASES)[number];
  register: ReturnType<ReturnType<typeof useForm<ProblemsForm>>["register"]>;
  invalid: boolean;
  error?: string;
  currentLength: number;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-1 flex-none text-brand-400" size={20} />
        <div className="space-y-2">
          <h3 className="font-semibold text-slate-100">{case_.title}</h3>
          <div className="space-y-1 text-xs text-slate-400">
            <div>
              <span className="text-slate-500">Mensaje:</span>{" "}
              <code className="text-red-300">{case_.errorMessage}</code>
            </div>
            <div>
              <span className="text-slate-500">URL afectada:</span>{" "}
              <code className="break-all text-slate-300">{case_.affectedUrl}</code>
            </div>
          </div>
        </div>
      </div>

      <details className="rounded-lg border border-white/10 bg-slate-950/40 group">
        <summary className="cursor-pointer list-none px-3 py-2 text-xs text-slate-400 hover:text-slate-200">
          Ver stack trace ↓
        </summary>
        <pre className="border-t border-white/10 p-3 text-[11px] leading-relaxed text-slate-400 overflow-x-auto whitespace-pre-wrap">
          {case_.stack}
        </pre>
      </details>

      <div className="rounded-lg bg-slate-950/40 p-4 text-sm text-slate-300 border border-white/5 whitespace-pre-line leading-relaxed">
        {case_.context}
      </div>

      <Field label={case_.prompt} required error={error}>
        <Textarea
          rows={6}
          placeholder="Hipótesis, pasos para diagnosticar, fix propuesto, riesgos..."
          invalid={invalid}
          {...register}
        />
        <div className="text-xs text-slate-500 text-right">
          {currentLength} caracteres · mínimo {case_.minLength}
        </div>
      </Field>
    </div>
  );
}
