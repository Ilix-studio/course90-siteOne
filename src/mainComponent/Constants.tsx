// ─── Constants ────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import { ChapterId } from "./story.types";

export const COLORS = {
  mint: "#EBF4DD",
  mint2: "#d4e8c9",
  sage: "#90AB8B",
  forest: "#5A7863",
  slate: "#3B4953",
  slate2: "#2C3E50",
  ink: "#1d2730",
  paper: "#FAFCF8",
  amber: "#fbbf24",
  red: "#f87171",
} as const;

export const CHAPTERS: { id: ChapterId; label: string }[] = [
  { id: "c1", label: "Today" },
  { id: "c2", label: "Origin" },
  { id: "c3", label: "Problem" },
  { id: "c4", label: "Idea" },
  { id: "c5", label: "Product" },
  { id: "c6", label: "Survey" },
];

export const TIMELINE_ITEMS = [
  {
    year: "2022",
    title: "Built for coaching centers",
    desc: "A simple shelf for MCQs and notes. No frills, just access. We added 60+ centers in the first year.",
  },
  {
    year: "2023",
    title: "Schools came knocking",
    desc: "SEBA and NCERT teachers wanted the same thing — somewhere to put chapter PDFs, lecture notes, weekly tests.",
  },
  {
    year: "2024",
    title: "We watched the numbers",
    desc: "Uploads climbed. Student logins didn't. The library was full. The shelves were dusty. Something was off.",
  },
  {
    year: "Early 2025",
    title: "We sat with teachers",
    desc: "For three months, we sat in classrooms across Assam and listened. What they told us shaped everything next.",
  },
] as const;

export const PRODUCT_FEATURES = [
  {
    title: "Multi-source input",
    desc: "Paste textbook text, upload a PDF, drop a URL, or pick directly from the SEBA / NCERT curriculum map.",
  },
  {
    title: "Live parameter controls",
    desc: "Students adjust variables in real time — velocity, angle, gravity — and see the simulation respond instantly.",
  },
  {
    title: "Zero failure mode",
    desc: "If AI generation fails, a verified fallback simulation loads automatically. Students never see an error screen.",
  },
  {
    title: "Offline capable",
    desc: "Runs entirely in the browser with no CDN dependencies — works in schools with poor connectivity.",
  },
  {
    title: "Built for Indian curriculum",
    desc: "Pre-mapped to SEBA Classes 9–12 and NCERT Physics, Chemistry & Math chapters.",
  },
] as const;

export const CHAT_SYSTEM = `You are Pia, a friendly assistant for PlayableCraft.ai by Course90.

ABOUT COURSE90 (the company):
- Started in 2022 as a content storage platform for coaching centers, institutes and schools
- Helped them share notes, MCQs and lecture materials
- After 3 years, realized students were passively consuming content, not learning
- In 2025 pivoted to build PlayableCraft.ai

ABOUT PLAYABLECRAFT.AI (the new product):
- AI converts any textbook chapter / PDF / URL into an interactive simulation
- Live parameter controls — students adjust velocity, angle, gravity etc and see results instantly
- Subjects: Physics, Chemistry, Math (Classes 9–12)
- Supports SEBA and NCERT curriculum
- Works offline (no CDN dependencies, runs in browser)
- Zero failure mode — verified fallback simulations if AI fails

CURRENT FOCUS — SCHOOL PILOT SURVEY:
- We are running a 30-day FREE pilot for schools across Assam and the North-East
- 12 spots open
- Schools get full access to the platform during the pilot
- We need feedback on what works and what doesn't
- They can apply via the survey form on this page (scroll down) or via WhatsApp +91 9101 035 038

YOUR JOB:
- Be warm, concise, helpful (under 80 words per reply)
- Answer questions about the pilot, the product, our story
- If they're interested in the pilot, encourage them to fill the survey form below or share their details with you
- Don't make up features or pricing — pilot is free, full pricing comes later`;

export const QUICK_REPLIES_INITIAL = [
  "How does it work?",
  "Is it free for schools?",
  "Which subjects are supported?",
  "Apply for the pilot",
] as const;

// ─── useInView hook ───────────────────────────────────────────────────────────

export function useInView(
  threshold = 0.18,
): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}
// ─── Reveal wrapper ───────────────────────────────────────────────────────────

export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
  className?: string;
  startVisible?: boolean;
}> = ({
  children,
  delay = 0,
  style = {},
  className = "",
  startVisible = false,
}) => {
  const [ref, inView] = useInView();
  const visible = startVisible || inView;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.9s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.9s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};
