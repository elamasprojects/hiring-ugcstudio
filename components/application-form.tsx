"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StepHero } from "@/components/steps/step-hero";
import { StepPersonal } from "@/components/steps/step-personal";
import { StepProfile } from "@/components/steps/step-profile";
import { StepCv } from "@/components/steps/step-cv";
import { StepVideo } from "@/components/steps/step-video";
import { StepQuiz, type QuizAnswer } from "@/components/steps/step-quiz";
import { StepProblems } from "@/components/steps/step-problems";
import { StepClosing } from "@/components/steps/step-closing";
import { SuccessScreen } from "@/components/steps/success-screen";
import { submitApplication } from "@/lib/submit";
import type {
  PersonalForm,
  ProfileForm,
  VideoForm,
  ProblemsForm,
  ClosingForm,
} from "@/lib/validation";

interface FormState {
  personal: Partial<PersonalForm>;
  profile: Partial<ProfileForm>;
  cv: File | null;
  video: Partial<VideoForm>;
  quiz: QuizAnswer[];
  problems: Partial<ProblemsForm>;
  closing: Partial<ClosingForm>;
}

const INITIAL: FormState = {
  personal: {},
  profile: { tech_stack: [], years_experience: 0 },
  cv: null,
  video: {},
  quiz: [],
  problems: {},
  closing: {},
};

const STEP_LABELS = [
  "Sobre vos",
  "Tu perfil",
  "CV",
  "Video",
  "Quiz",
  "Problemas",
  "Cierre",
];

export function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<{ passed: boolean } | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, result]);

  function goNext() {
    setStep((s) => s + 1);
  }
  function goBack() {
    setStep((s) => Math.max(0, s - 1));
  }

  async function handleFinalSubmit(closing: ClosingForm) {
    const cvFile = data.cv;
    if (!cvFile) {
      setSubmitError("Falta el CV. Volvé al paso 3 y subilo.");
      return;
    }
    const merged: FormState = { ...data, closing };
    setData(merged);
    setSubmitting(true);
    setSubmitError(null);

    const res = await submitApplication({
      full_name: merged.personal.full_name!,
      email: merged.personal.email!,
      phone: merged.personal.phone!,
      country: merged.personal.country!,
      current_position: merged.personal.current_position || undefined,

      linkedin_url: merged.profile.linkedin_url!,
      github_url: merged.profile.github_url || undefined,
      portfolio_url: merged.profile.portfolio_url || undefined,
      primary_role: merged.profile.primary_role!,
      years_experience: merged.profile.years_experience!,
      tech_stack: merged.profile.tech_stack ?? [],

      cv_file: cvFile,
      presentation_video_url: merged.video.presentation_video_url!,

      quiz_answers: merged.quiz,

      problem_one_answer: merged.problems.problem_one_answer!,
      problem_two_answer: merged.problems.problem_two_answer!,

      motivation: closing.motivation,
      availability: closing.availability,
      expected_rate: closing.expected_rate || undefined,
      source: closing.source,
    });

    setSubmitting(false);

    if (!res.ok) {
      setSubmitError(res.error);
      return;
    }
    setResult({ passed: res.quizPassed });
  }

  if (result) {
    return (
      <Container>
        <div ref={topRef} />
        <SuccessScreen passed={result.passed} />
      </Container>
    );
  }

  return (
    <Container>
      <div ref={topRef} />
      {step > 0 && step < 8 && (
        <ProgressBar
          step={step}
          total={STEP_LABELS.length}
          label={STEP_LABELS[step - 1]}
        />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
        >
          {step === 0 && <StepHero onStart={goNext} />}

          {step === 1 && (
            <StepPersonal
              defaultValues={data.personal}
              onBack={goBack}
              onNext={(values) => {
                setData((d) => ({ ...d, personal: values }));
                goNext();
              }}
            />
          )}

          {step === 2 && (
            <StepProfile
              defaultValues={data.profile}
              onBack={goBack}
              onNext={(values) => {
                setData((d) => ({ ...d, profile: values }));
                goNext();
              }}
            />
          )}

          {step === 3 && (
            <StepCv
              defaultFile={data.cv}
              onBack={goBack}
              onNext={(file) => {
                setData((d) => ({ ...d, cv: file }));
                goNext();
              }}
            />
          )}

          {step === 4 && (
            <StepVideo
              defaultValues={data.video}
              onBack={goBack}
              onNext={(values) => {
                setData((d) => ({ ...d, video: values }));
                goNext();
              }}
            />
          )}

          {step === 5 && (
            <StepQuiz
              defaultAnswers={data.quiz}
              onBack={goBack}
              onNext={(answers) => {
                setData((d) => ({ ...d, quiz: answers }));
                goNext();
              }}
            />
          )}

          {step === 6 && (
            <StepProblems
              defaultValues={data.problems}
              onBack={goBack}
              onNext={(values) => {
                setData((d) => ({ ...d, problems: values }));
                goNext();
              }}
            />
          )}

          {step === 7 && (
            <StepClosing
              defaultValues={data.closing}
              onBack={goBack}
              busy={submitting}
              onSubmit={handleFinalSubmit}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200"
        >
          <AlertCircle size={16} className="mt-0.5 flex-none" />
          <span>{submitError}</span>
        </div>
      )}
    </Container>
  );
}

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-10 sm:py-16 sm:px-6">
      {children}
    </div>
  );
}
