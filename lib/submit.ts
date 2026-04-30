import { getSupabaseClient } from "./supabase";
import { QUIZ_QUESTIONS, QUIZ_PASS_THRESHOLD } from "./quiz-config";
import type {
  Availability,
  ApplicationSource,
  DeveloperApplicationInsert,
  PrimaryRole,
  QuizAnswerLog,
} from "@/types/database";

export interface SubmitInput {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  current_position?: string;

  linkedin_url: string;
  github_url?: string;
  portfolio_url?: string;
  primary_role: PrimaryRole;
  years_experience: number;
  tech_stack: string[];

  cv_file: File;
  presentation_video_url: string;

  quiz_answers: { questionId: string; selected: string }[];

  problem_one_answer: string;
  problem_two_answer: string;

  motivation: string;
  availability: Availability;
  expected_rate?: string;
  source: ApplicationSource;
}

export interface SubmitResult {
  ok: true;
  applicationId: string;
  quizPassed: boolean;
  quizScore: number;
  quizTotal: number;
}

export interface SubmitError {
  ok: false;
  error: string;
}

const CV_BUCKET = "developer-cvs";

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function gradeQuiz(answers: { questionId: string; selected: string }[]): {
  log: QuizAnswerLog[];
  score: number;
  total: number;
  passed: boolean;
} {
  const total = QUIZ_QUESTIONS.length;
  const log: QuizAnswerLog[] = QUIZ_QUESTIONS.map((q) => {
    const a = answers.find((x) => x.questionId === q.id);
    const selected = a?.selected ?? "";
    return {
      questionId: q.id,
      selected,
      correct: selected === q.correctOptionId,
    };
  });
  const score = log.filter((x) => x.correct).length;
  return { log, score, total, passed: score >= QUIZ_PASS_THRESHOLD };
}

export async function submitApplication(
  input: SubmitInput
): Promise<SubmitResult | SubmitError> {
  const supabase = getSupabaseClient();
  const { log, score, total, passed } = gradeQuiz(input.quiz_answers);

  // 1) upload CV
  const folder = (typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const cvPath = `${folder}/${sanitizeFilename(input.cv_file.name) || "cv.pdf"}`;

  const upload = await supabase.storage
    .from(CV_BUCKET)
    .upload(cvPath, input.cv_file, {
      cacheControl: "3600",
      upsert: false,
      contentType: input.cv_file.type,
    });

  if (upload.error) {
    return {
      ok: false,
      error: `No pudimos subir tu CV (${upload.error.message}). Probá de nuevo.`,
    };
  }

  // 2) insert application row
  const row: DeveloperApplicationInsert = {
    full_name: input.full_name,
    email: input.email,
    phone: input.phone,
    country: input.country,
    current_position: input.current_position || null,

    linkedin_url: input.linkedin_url,
    github_url: input.github_url || null,
    portfolio_url: input.portfolio_url || null,
    primary_role: input.primary_role,
    years_experience: input.years_experience,
    tech_stack: input.tech_stack,

    cv_url: upload.data.path,
    presentation_video_url: input.presentation_video_url,

    quiz_answers: log,
    quiz_score: score,
    quiz_total: total,
    quiz_passed: passed,

    problem_one_answer: input.problem_one_answer,
    problem_two_answer: input.problem_two_answer,

    motivation: input.motivation,
    availability: input.availability,
    expected_rate: input.expected_rate || null,
    source: input.source,
  };

  const { data, error } = await supabase
    .from("developer_applications")
    .insert(row)
    .select("id")
    .single();

  if (error || !data) {
    // best-effort cleanup of the orphan upload
    await supabase.storage.from(CV_BUCKET).remove([cvPath]).catch(() => {});
    return {
      ok: false,
      error: `No pudimos guardar tu aplicación (${error?.message ?? "desconocido"}). Probá de nuevo.`,
    };
  }

  // 3) fire-and-forget admin notification — never block the user on this
  supabase.functions
    .invoke("notify-new-developer-application", {
      body: { application_id: data.id },
    })
    .catch((err) => console.error("notify-new-developer-application failed:", err));

  return {
    ok: true,
    applicationId: data.id,
    quizPassed: passed,
    quizScore: score,
    quizTotal: total,
  };
}
