export type DeveloperApplicationStatus =
  | "pending"
  | "reviewing"
  | "interview_scheduled"
  | "accepted"
  | "rejected";

export type PrimaryRole = "full_stack" | "frontend" | "backend" | "other";

export type Availability =
  | "full_time"
  | "part_time"
  | "freelance"
  | "contract";

export type ApplicationSource =
  | "linkedin"
  | "twitter"
  | "instagram"
  | "whatsapp"
  | "ad"
  | "referral"
  | "other";

export interface QuizAnswerLog {
  questionId: string;
  selected: string;
  correct: boolean;
}

export interface DeveloperApplicationInsert {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  linkedin_url: string;
  github_url?: string | null;
  portfolio_url?: string | null;
  cv_url?: string | null;
  presentation_video_url?: string | null;
  years_experience: number;
  primary_role: PrimaryRole;
  current_position?: string | null;
  tech_stack: string[];
  quiz_answers: QuizAnswerLog[];
  quiz_score: number;
  quiz_total: number;
  quiz_passed: boolean;
  problem_one_answer?: string | null;
  problem_two_answer?: string | null;
  motivation?: string | null;
  availability?: Availability | null;
  expected_rate?: string | null;
  source?: ApplicationSource | null;
}
