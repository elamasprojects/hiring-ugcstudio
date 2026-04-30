import { z } from "zod";
import { QUIZ_QUESTIONS } from "./quiz-config";
import { PROBLEM_CASES } from "./problem-cases";

const urlField = (msg: string) =>
  z
    .string()
    .trim()
    .min(1, msg)
    .url("Debe ser una URL válida (incluyendo https://)");

const optionalUrlField = z
  .string()
  .trim()
  .optional()
  .refine((v) => !v || /^https?:\/\//i.test(v), {
    message: "Debe empezar con http:// o https://",
  });

export const personalSchema = z.object({
  full_name: z.string().trim().min(2, "Mínimo 2 caracteres"),
  email: z
    .string()
    .trim()
    .email("Email inválido")
    .toLowerCase(),
  phone: z
    .string()
    .trim()
    .min(5, "Teléfono requerido")
    .regex(/^[+\d][\d\s\-().]{4,}$/, "Sólo números, espacios, +, -, ()"),
  country: z.string().trim().min(2, "País requerido"),
  current_position: z.string().trim().optional(),
});

export const profileSchema = z.object({
  linkedin_url: urlField("LinkedIn es obligatorio").refine(
    (v) => v.includes("linkedin.com"),
    { message: "Debe ser un link de LinkedIn" }
  ),
  github_url: optionalUrlField,
  portfolio_url: optionalUrlField,
  primary_role: z.enum(["full_stack", "frontend", "backend", "other"], {
    message: "Elegí un rol",
  }),
  years_experience: z
    .number({ message: "Tiene que ser un número" })
    .int()
    .min(0, "Mínimo 0")
    .max(40, "Máximo 40"),
  tech_stack: z
    .array(z.string())
    .min(1, "Elegí al menos una tecnología")
    .max(20, "Demasiadas tecnologías"),
});

export const cvSchema = z.object({
  cv_file: z
    .instanceof(File, { message: "Subí tu CV (PDF, DOC o DOCX)" })
    .refine((f) => f.size <= 10 * 1024 * 1024, "El archivo supera los 10MB")
    .refine(
      (f) =>
        [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(f.type),
      "Sólo PDF, DOC o DOCX"
    ),
});

export const videoSchema = z.object({
  presentation_video_url: urlField(
    "Pegá el link de tu video de presentación"
  ).refine(
    (v) =>
      /(?:youtube\.com|youtu\.be|tiktok\.com|loom\.com|vimeo\.com|drive\.google\.com|tella\.tv)/i.test(
        v
      ),
    { message: "Aceptamos YouTube, TikTok, Loom, Vimeo, Drive o Tella" }
  ),
});

const quizAnswerSchema = z.object({
  questionId: z.string(),
  selected: z.string().min(1, "Respondé esta pregunta"),
});

export const quizSchema = z.object({
  quiz_answers: z
    .array(quizAnswerSchema)
    .length(QUIZ_QUESTIONS.length, "Tenés que responder todas las preguntas"),
});

export const problemsSchema = z.object({
  problem_one_answer: z
    .string()
    .trim()
    .min(
      PROBLEM_CASES[0].minLength,
      `Mínimo ${PROBLEM_CASES[0].minLength} caracteres`
    ),
  problem_two_answer: z
    .string()
    .trim()
    .min(
      PROBLEM_CASES[1].minLength,
      `Mínimo ${PROBLEM_CASES[1].minLength} caracteres`
    ),
});

export const closingSchema = z.object({
  motivation: z
    .string()
    .trim()
    .min(50, "Mínimo 50 caracteres — contanos un poco más"),
  availability: z.enum(
    ["full_time", "part_time", "freelance", "contract"],
    { message: "Elegí una opción" }
  ),
  expected_rate: z.string().trim().optional(),
  source: z.enum(
    [
      "linkedin",
      "twitter",
      "instagram",
      "whatsapp",
      "ad",
      "referral",
      "other",
    ],
    { message: "Elegí una opción" }
  ),
});

export const fullApplicationSchema = personalSchema
  .merge(profileSchema)
  .merge(videoSchema)
  .merge(quizSchema)
  .merge(problemsSchema)
  .merge(closingSchema);

export type PersonalForm = z.infer<typeof personalSchema>;
export type ProfileForm = z.infer<typeof profileSchema>;
export type VideoForm = z.infer<typeof videoSchema>;
export type QuizForm = z.infer<typeof quizSchema>;
export type ProblemsForm = z.infer<typeof problemsSchema>;
export type ClosingForm = z.infer<typeof closingSchema>;
export type FullApplication = z.infer<typeof fullApplicationSchema>;
