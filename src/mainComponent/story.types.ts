// ─── Types ────────────────────────────────────────────────────────────────────

export type ChapterId = "c1" | "c2" | "c3" | "c4" | "c5" | "c6";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface SurveyForm {
  name: string;
  role: string;
  school: string;
  board: string;
  students: string;
  email: string;
  phone: string;
  note: string;
}
