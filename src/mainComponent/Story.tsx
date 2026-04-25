import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChapterId } from "./story.types";

import {
  CHAPTERS,
  COLORS,
  PRODUCT_FEATURES,
  Reveal,
  TIMELINE_ITEMS,
} from "./Constants";
import { SimulationDoodle } from "@/mainComponent/SimulationDoodle";
import { SurveyCard } from "./SurveyCard";
import { ChatWidget } from "./ChatWidget";

// ─── Main page ────────────────────────────────────────────────────────────────

const Story: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<ChapterId>("c1");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sectionRefs = useRef<Record<ChapterId, HTMLElement | null>>({
    c1: null,
    c2: null,
    c3: null,
    c4: null,
    c5: null,
    c6: null,
  });
  const surveyRef = useRef<HTMLElement | null>(null);

  const scrollTo = useCallback((id: ChapterId | "c6-survey") => {
    const el =
      id === "c6-survey"
        ? surveyRef.current
        : sectionRefs.current[id as ChapterId];
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Rail active state via IntersectionObserver
  useEffect(() => {
    const ids: ChapterId[] = ["c1", "c2", "c3", "c4", "c5", "c6"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveChapter(e.target.id as ChapterId);
        });
      },
      { threshold: 0.4 },
    );
    ids.forEach((id) => {
      const el = sectionRefs.current[id];
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const chapterStyle: React.CSSProperties = {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "120px 6vw 80px",
    position: "relative",
    overflow: "hidden",
  };

  const chapterTag = (num: number, label: string, center = false) => (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        font: "700 11px/1 Inter",
        letterSpacing: ".18em",
        textTransform: "uppercase",
        color: COLORS.forest,
        marginBottom: 20,
        justifyContent: center ? "center" : undefined,
      }}
    >
      <span
        style={{
          display: "inline-grid",
          placeItems: "center",
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: COLORS.slate,
          color: COLORS.mint,
          fontFamily: "'Fraunces', serif",
          fontWeight: 800,
          fontSize: 13,
          letterSpacing: 0,
        }}
      >
        {num}
      </span>
      {label}
    </div>
  );

  return (
    <>
      <link
        href='https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700;9..144,800;9..144,900&family=Inter:wght@300;400;500;600;700;800&display=swap'
        rel='stylesheet'
      />

      <style>{`
        :root {
          --mint: #EBF4DD; --sage: #90AB8B; --forest: #5A7863;
          --slate: #3B4953; --amber: #fbbf24;
        }
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; background: var(--mint); color: var(--slate); font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        ::selection { background: var(--forest); color: var(--mint); }
        @keyframes floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 8px rgba(251,191,36,.18), 0 0 0 24px rgba(251,191,36,.08); } 50% { box-shadow: 0 0 0 14px rgba(251,191,36,.22), 0 0 0 36px rgba(251,191,36,.04); } }
        @keyframes wheel { 0% { transform: translate(-50%,0); opacity:1; } 80%,100% { transform: translate(-50%,12px); opacity:0; } }
        .underline-sketch { position: relative; display: inline-block; }
        .underline-sketch::after { content: ''; position: absolute; left: -3px; right: -3px; bottom: -2px; height: 10px; background: rgba(144,171,139,.35); border-radius: 6px; transform: rotate(-.6deg); z-index: -1; }
        .feat-card:hover { background: #fff !important; transform: translateX(4px); box-shadow: 0 10px 28px rgba(59,73,83,.08); }
        .aud-card:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(59,73,83,.1); }
        input[type=range]::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border-radius: 50%; background: var(--mint); border: 2px solid var(--forest); cursor: pointer; }
        input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: var(--mint); border: 2px solid var(--forest); cursor: pointer; }
        select option { background: #2C3E50; color: #EBF4DD; }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .responsive-grid { grid-template-columns: 1fr !important; gap: 30px !important; }
          .responsive-grid-3 { grid-template-columns: 1fr !important; }
          section { padding: 80px 4vw 60px !important; }
        }

        @media (max-width: 640px) {
          header { padding: 8px 12px !important; top: 12px !important; left: 12px !important; right: 12px !important; }
          .desktop-nav { display: none !important; }
          .mobile-hamburger { display: flex !important; }
          .mobile-menu { 
            display: flex !important;
            position: absolute;
            top: 100%;
            right: 0;
            left: 0;
            margin-top: 8px;
            flex-direction: column;
            background: rgba(255,255,255,.95);
            border-radius: 12;
            padding: 12px;
            border: 1px solid rgba(90,120,99,.18);
            box-shadow: 0 8px 24px rgba(59,73,83,.12);
            gap: 8px;
          }
          .mobile-menu button { 
            width: 100%;
            text-align: left;
            padding: 10px 14px !important;
          }
        }

        @media (max-width: 300px) {
          header { padding: 6px 8px !important; top: 6px !important; left: 6px !important; right: 6px !important; }
          header > a { fontSize: 12px !important; gap: 6px !important; }
          header > a span:first-child { width: 22px !important; height: 22px !important; font-size: 11px !important; }
          .mobile-hamburger { width: 28px !important; height: 28px !important; }
        }

        .mobile-hamburger { display: none; }
        .mobile-menu { display: none; }
      `}</style>

      {/* Top bar */}
      <header
        style={{
          position: "fixed",
          top: 16,
          left: 16,
          right: 16,
          zIndex: 55,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          borderRadius: 14,
          background: "rgba(255,255,255,.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(90,120,99,.18)",
          boxShadow: "0 6px 24px rgba(59,73,83,.06)",
        }}
      >
        <a
          href='#c1'
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontWeight: 800,
            color: COLORS.slate,
            textDecoration: "none",
          }}
        >
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              background: COLORS.slate,
              color: COLORS.mint,
              display: "grid",
              placeItems: "center",
              fontFamily: "'Fraunces', serif",
              fontWeight: 800,
            }}
          >
            C
          </span>
          <span>
            course<span style={{ color: COLORS.forest }}>90</span>
          </span>
        </a>
        <nav
          className='desktop-nav'
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => scrollTo("c5")}
            style={{
              background: "transparent",
              border: "none",
              color: COLORS.forest,
              fontSize: 13,
              fontWeight: 600,
              padding: "8px 14px",
              borderRadius: 9,
              cursor: "pointer",
            }}
          >
            Product
          </button>
          <button
            onClick={() => scrollTo("c6")}
            style={{
              background: "transparent",
              border: "none",
              color: COLORS.forest,
              fontSize: 13,
              fontWeight: 600,
              padding: "8px 14px",
              borderRadius: 9,
              cursor: "pointer",
            }}
          >
            Survey
          </button>
          <button
            onClick={() => scrollTo("c5")}
            style={{
              background: COLORS.slate,
              color: COLORS.mint,
              fontSize: 13,
              fontWeight: 700,
              padding: "9px 16px",
              borderRadius: 9,
              border: "none",
              cursor: "pointer",
              transition: "transform .15s, background .15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = COLORS.forest;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = COLORS.slate;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Try Playable Craft
          </button>
        </nav>
        <button
          className='mobile-hamburger'
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            justifyContent: "center",
            gap: 4,
            width: 32,
            height: 32,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 4,
          }}
        >
          <span
            style={{
              width: 20,
              height: 2,
              background: COLORS.slate,
              borderRadius: 2,
              transition: mobileMenuOpen
                ? "transform 0.2s, opacity 0.2s"
                : "none",
              transform: mobileMenuOpen
                ? "rotate(45deg) translate(5px, 5px)"
                : "none",
            }}
          />
          <span
            style={{
              width: 20,
              height: 2,
              background: COLORS.slate,
              borderRadius: 2,
              opacity: mobileMenuOpen ? 0 : 1,
              transition: "opacity 0.2s",
            }}
          />
          <span
            style={{
              width: 20,
              height: 2,
              background: COLORS.slate,
              borderRadius: 2,
              transition: mobileMenuOpen
                ? "transform 0.2s, opacity 0.2s"
                : "none",
              transform: mobileMenuOpen
                ? "rotate(-45deg) translate(5px, -5px)"
                : "none",
            }}
          />
        </button>
        {mobileMenuOpen && (
          <nav
            className='mobile-menu'
            style={{
              display: "none",
              position: "absolute",
              top: "100%",
              right: 0,
              left: 0,
              marginTop: 8,
              flexDirection: "column",
              background: "rgba(255,255,255,.95)",
              borderRadius: 12,
              padding: 12,
              border: "1px solid rgba(90,120,99,.18)",
              boxShadow: "0 8px 24px rgba(59,73,83,.12)",
              gap: 8,
            }}
          >
            <button
              onClick={() => {
                scrollTo("c5");
                setMobileMenuOpen(false);
              }}
              style={{
                background: "transparent",
                border: "none",
                color: COLORS.forest,
                fontSize: 13,
                fontWeight: 600,
                padding: "10px 14px",
                borderRadius: 9,
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
              }}
            >
              Product
            </button>
            <button
              onClick={() => {
                scrollTo("c6");
                setMobileMenuOpen(false);
              }}
              style={{
                background: "transparent",
                border: "none",
                color: COLORS.forest,
                fontSize: 13,
                fontWeight: 600,
                padding: "10px 14px",
                borderRadius: 9,
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
              }}
            >
              Survey
            </button>
            <button
              onClick={() => {
                scrollTo("c5");
                setMobileMenuOpen(false);
              }}
              style={{
                background: COLORS.slate,
                color: COLORS.mint,
                fontSize: 13,
                fontWeight: 700,
                padding: "10px 14px",
                borderRadius: 9,
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
              }}
            >
              Try Playable Craft
            </button>
          </nav>
        )}
      </header>

      {/* Side rail */}
      <nav
        style={{
          position: "fixed",
          top: "15%",
          right: 24,
          transform: "translateY(-50%)",
          zIndex: 60,
          display: "flex",
          flexDirection: "row",
          gap: 14,
          padding: "14px 10px",
          borderRadius: 30,
          background: "rgba(255,255,255,.6)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(90,120,99,.18)",
        }}
        className='hidden-mobile'
      >
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => scrollTo(ch.id)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: COLORS.forest,
              font: "600 11px/1 Inter",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              padding: 0,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background:
                  activeChapter === ch.id ? COLORS.forest : "transparent",
                border: `1.5px solid ${activeChapter === ch.id ? COLORS.forest : COLORS.sage}`,
                transition: "all .3s",
                transform: activeChapter === ch.id ? "scale(1.25)" : "scale(1)",
                display: "inline-block",
              }}
            />
            <span
              style={{
                opacity: activeChapter === ch.id ? 1 : 0,
                maxWidth: activeChapter === ch.id ? 120 : 0,
                overflow: "hidden",
                whiteSpace: "nowrap",
                transition: "all .25s",
                marginLeft: 2,
              }}
            >
              {ch.label}
            </span>
          </button>
        ))}
      </nav>

      <main>
        {/* ── Ch1: Hero ── */}
        <section
          id='c1'
          ref={(el) => {
            sectionRefs.current.c1 = el;
          }}
          style={{
            ...chapterStyle,
            background:
              "radial-gradient(70% 60% at 80% 20%, rgba(144,171,139,.35) 0%, transparent 60%), radial-gradient(60% 50% at 10% 90%, rgba(59,73,83,.10) 0%, transparent 60%), linear-gradient(180deg,#EBF4DD 0%,#dfecd1 100%)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr .9fr",
              gap: 60,
              alignItems: "center",
              maxWidth: 1240,
              margin: "0 auto",
              width: "100%",
            }}
            className='responsive-grid'
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,.7)",
                  border: `1px solid ${COLORS.sage}`,
                  borderRadius: 30,
                  padding: "6px 14px",
                  marginBottom: 24,
                  fontSize: 13,
                  color: COLORS.forest,
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    background: COLORS.forest,
                    color: COLORS.mint,
                    fontSize: 10,
                    fontWeight: 800,
                    borderRadius: 20,
                    padding: "2px 9px",
                    letterSpacing: ".06em",
                  }}
                >
                  NEW
                </span>
                Pilot now open for SEBA &amp; NCERT schools
              </div>
              <h1
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 800,
                  fontSize: "clamp(40px,6.5vw,84px)",
                  lineHeight: 1.02,
                  letterSpacing: "-.035em",
                  margin: "0 0 24px",
                  color: COLORS.slate,
                }}
              >
                A small story about how we kept the
                <br />
                <em
                  style={{
                    fontStyle: "italic",
                    color: COLORS.forest,
                    fontWeight: 600,
                  }}
                >
                  library
                </em>{" "}
                and built
                <br />a playground next door.
              </h1>
              <p
                style={{
                  fontSize: "clamp(17px,1.6vw,21px)",
                  lineHeight: 1.55,
                  color: "#4a5e62",
                  maxWidth: 640,
                  margin: "0 0 28px",
                }}
              >
                Course90 began as a quiet content platform for coaching centers,
                institutes and schools. Five chapters later, we built something
                we couldn't have imagined back then. Scroll to read.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  marginTop: 16,
                }}
              >
                <button
                  onClick={() => scrollTo("c2")}
                  style={{
                    background: COLORS.slate,
                    color: COLORS.mint,
                    border: "none",
                    borderRadius: 12,
                    padding: "14px 26px",
                    font: "700 14px/1 Inter",
                    cursor: "pointer",
                    boxShadow: "0 6px 20px rgba(59,73,83,.22)",
                    transition: "all .2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = COLORS.forest;
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = COLORS.slate;
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Start the story →
                </button>
                <button
                  onClick={() => scrollTo("c6")}
                  style={{
                    background: "transparent",
                    color: COLORS.forest,
                    border: `1.5px solid ${COLORS.sage}`,
                    padding: "13px 24px",
                    borderRadius: 12,
                    font: "600 14px/1 Inter",
                    cursor: "pointer",
                    transition: "all .15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(144,171,139,.18)")
                  }
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  Skip to survey
                </button>
              </div>
            </div>
            {/* Hero art: floating cards */}
            <div
              style={{
                position: "relative",
                aspectRatio: "1/1",
                maxWidth: 480,
                width: "100%",
                margin: "0 auto",
              }}
              aria-hidden='true'
            >
              {[
                {
                  cls: {
                    top: "8%",
                    left: 0,
                    width: "46%",
                    animationDelay: "0s",
                  },
                  icon: (
                    <path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
                  ),
                  title: "Notes & PDFs",
                  sub: "Chapter 7 · Physics · Class 11",
                },
                {
                  cls: {
                    top: "24%",
                    right: 0,
                    width: "50%",
                    animationDelay: "-2s",
                  },
                  icon: (
                    <>
                      <circle cx='12' cy='12' r='10' />
                      <path d='m9 12 2 2 4-4' />
                    </>
                  ),
                  title: "MCQ Bank",
                  sub: "2,310 questions · auto-graded",
                },
                {
                  cls: {
                    bottom: "8%",
                    left: "14%",
                    width: "54%",
                    animationDelay: "-4s",
                  },
                  icon: (
                    <>
                      <path d='M3 3v18h18' />
                      <path d='m7 14 4-4 4 4 5-5' />
                    </>
                  ),
                  title: "Engagement: 18%",
                  sub: "…and that's where our story turns.",
                },
              ].map((c, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    borderRadius: 18,
                    background: "#fff",
                    boxShadow: "0 20px 50px rgba(59,73,83,.18)",
                    border: "1px solid rgba(90,120,99,.2)",
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    animation: `floaty ${6 + i}s ease-in-out infinite`,
                    ...c.cls,
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 9,
                      display: "grid",
                      placeItems: "center",
                      background: COLORS.mint,
                    }}
                  >
                    <svg
                      width='18'
                      height='18'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke={COLORS.forest}
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      {c.icon}
                    </svg>
                  </div>
                  <h4
                    style={{
                      margin: "8px 0 0",
                      fontSize: 14,
                      fontWeight: 700,
                      color: COLORS.slate,
                    }}
                  >
                    {c.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: 11, color: COLORS.forest }}>
                    {c.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Scroll hint */}
          <div
            style={{
              position: "absolute",
              bottom: 30,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              color: COLORS.forest,
              font: "600 10px/1 Inter",
              letterSpacing: ".2em",
              textTransform: "uppercase",
            }}
          >
            <span>Scroll</span>
            <span
              style={{
                width: 22,
                height: 34,
                border: `1.5px solid ${COLORS.forest}`,
                borderRadius: 14,
                position: "relative",
                display: "block",
              }}
            >
              <span
                style={{
                  content: "",
                  position: "absolute",
                  top: 6,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 3,
                  height: 6,
                  background: COLORS.forest,
                  borderRadius: 2,
                  display: "block",
                  animation: "wheel 1.6s infinite",
                }}
              />
            </span>
          </div>
        </section>

        {/* ── Ch2: Origin ── */}
        <section
          id='c2'
          ref={(el) => {
            sectionRefs.current.c2 = el;
          }}
          style={{
            ...chapterStyle,
            background: "linear-gradient(180deg,#dfecd1 0%,#EBF4DD 100%)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: ".9fr 1.1fr",
              gap: 60,
              alignItems: "center",
              maxWidth: 1240,
              margin: "0 auto",
              width: "100%",
            }}
            className='responsive-grid'
          >
            <div>
              <Reveal>{chapterTag(1, "Where we started")}</Reveal>
              <Reveal delay={0.08}>
                <h1
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 800,
                    fontSize: "clamp(40px,6.5vw,84px)",
                    lineHeight: 1.02,
                    letterSpacing: "-.035em",
                    margin: "0 0 24px",
                    color: COLORS.slate,
                  }}
                >
                  We were a{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      color: COLORS.forest,
                      fontWeight: 600,
                    }}
                  >
                    content storage
                  </em>{" "}
                  platform.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p
                  style={{
                    fontSize: "clamp(17px,1.6vw,21px)",
                    lineHeight: 1.55,
                    color: "#4a5e62",
                    maxWidth: 640,
                    margin: "0 0 28px",
                  }}
                >
                  Coaching centers needed a clean way to share notes. Institutes
                  wanted a question bank. Schools wanted students to access
                  materials from home. We built it. Quietly. For three years.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 14,
                  }}
                  className='responsive-grid-3'
                >
                  {[
                    {
                      icon: (
                        <>
                          <path d='M22 10v6M2 10l10-5 10 5-10 5z' />
                          <path d='M6 12v5c3 3 9 3 12 0v-5' />
                        </>
                      ),
                      title: "Coaching centers",
                      sub: "NEET, JEE, civils",
                    },
                    {
                      icon: (
                        <path d='M3 21h18M5 21V7l7-4 7 4v14M9 9h1M9 13h1M9 17h1M14 9h1M14 13h1M14 17h1' />
                      ),
                      title: "Institutes",
                      sub: "Polytechnic, ITI",
                    },
                    {
                      icon: (
                        <>
                          <path d='m4 6 8-4 8 4-8 4z' />
                          <path d='M2 10h20M6 12v5c2.5 2 9.5 2 12 0v-5' />
                        </>
                      ),
                      title: "Schools",
                      sub: "SEBA · NCERT · CBSE",
                    },
                  ].map((a) => (
                    <div
                      key={a.title}
                      className='aud-card'
                      style={{
                        background: "#fff",
                        border: "1px solid rgba(90,120,99,.2)",
                        borderRadius: 14,
                        padding: "18px 16px",
                        textAlign: "center",
                        transition: "all .25s",
                      }}
                    >
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 11,
                          background: COLORS.mint,
                          display: "grid",
                          placeItems: "center",
                          margin: "0 auto 10px",
                        }}
                      >
                        <svg
                          width='22'
                          height='22'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke={COLORS.forest}
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        >
                          {a.icon}
                        </svg>
                      </div>
                      <h4
                        style={{
                          margin: "0 0 4px",
                          font: "700 14px/1.3 Inter",
                          color: COLORS.slate,
                        }}
                      >
                        {a.title}
                      </h4>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 12,
                          color: COLORS.forest,
                        }}
                      >
                        {a.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <div style={{ position: "relative", paddingLeft: 40 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 14,
                    top: 8,
                    bottom: 8,
                    width: 2,
                    background: `linear-gradient(180deg,${COLORS.sage},transparent)`,
                  }}
                />
                {TIMELINE_ITEMS.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                      marginBottom: i < TIMELINE_ITEMS.length - 1 ? 36 : 0,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: -32,
                        top: 6,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: COLORS.paper,
                        border: `2.5px solid ${COLORS.forest}`,
                      }}
                    />
                    <div
                      style={{
                        font: "700 12px/1 Inter",
                        color: COLORS.forest,
                        letterSpacing: ".1em",
                        marginBottom: 6,
                      }}
                    >
                      {item.year}
                    </div>
                    <h3
                      style={{
                        margin: "0 0 6px",
                        font: "700 18px/1.3 Inter",
                        color: COLORS.slate,
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 14,
                        color: "#5b6e74",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Ch3: Problem ── */}
        <section
          id='c3'
          ref={(el) => {
            sectionRefs.current.c3 = el;
          }}
          style={{
            ...chapterStyle,
            background:
              "radial-gradient(80% 60% at 20% 80%, rgba(248,113,113,.08), transparent 60%), linear-gradient(180deg,#EBF4DD 0%,#e6f0d4 100%)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr .9fr",
              gap: 60,
              alignItems: "center",
              maxWidth: 1240,
              margin: "0 auto",
              width: "100%",
            }}
            className='responsive-grid'
          >
            <div>
              <Reveal>{chapterTag(2, "Then we noticed something")}</Reveal>
              <Reveal delay={0.08}>
                <h1
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 800,
                    fontSize: "clamp(40px,6.5vw,84px)",
                    lineHeight: 1.02,
                    letterSpacing: "-.035em",
                    margin: "0 0 24px",
                    color: COLORS.slate,
                  }}
                >
                  Students were{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      color: COLORS.forest,
                      fontWeight: 600,
                    }}
                  >
                    scrolling past
                  </em>{" "}
                  physics
                  <br />
                  like it was a recipe blog.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <blockquote
                  style={{
                    background: COLORS.paper,
                    borderLeft: `4px solid ${COLORS.red}`,
                    borderRadius: "0 14px 14px 0",
                    padding: "22px 24px",
                    margin: "24px 0",
                    font: "italic 600 18px/1.5 'Fraunces',serif",
                    color: COLORS.slate,
                    boxShadow: "0 8px 24px rgba(59,73,83,.06)",
                  }}
                >
                  "We have all the chapters online. We have the videos. The
                  PDFs. They open it, scroll, and close. Reading about a
                  pendulum is not the same as <em>understanding</em> a
                  pendulum."
                  <span
                    style={{
                      display: "block",
                      marginTop: 10,
                      font: "400 12px/1 Inter",
                      color: COLORS.forest,
                      fontStyle: "normal",
                      letterSpacing: ".05em",
                    }}
                  >
                    — Mrs. R. Baruah, Physics teacher, Class 11, Guwahati
                  </span>
                </blockquote>
              </Reveal>
              <Reveal delay={0.24}>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "24px 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  {[
                    {
                      text: (
                        <>
                          <strong>Passive content.</strong> Reading a chapter
                          and watching a video are still consumption, not
                          exploration.
                        </>
                      ),
                    },
                    {
                      text: (
                        <>
                          <strong>Lab gap.</strong> Most schools we visited had
                          no working physics lab — or one used twice a year.
                        </>
                      ),
                    },
                    {
                      text: (
                        <>
                          <strong>Abstract concepts stayed abstract.</strong>{" "}
                          Velocity, gravity, wave interference — words on a
                          page.
                        </>
                      ),
                    },
                  ].map((li, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        gap: 14,
                        alignItems: "flex-start",
                        fontSize: 15,
                        color: "#4a5e62",
                        lineHeight: 1.55,
                      }}
                    >
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          background: "rgba(248,113,113,.15)",
                          color: COLORS.red,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                          fontWeight: 800,
                        }}
                      >
                        !
                      </span>
                      <span>{li.text}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            {/* Pain illustration */}
            <Reveal delay={0.16}>
              <div
                style={{
                  position: "relative",
                  aspectRatio: "1.1/1",
                  width: "100%",
                  maxWidth: 460,
                  margin: "0 auto",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "'Fraunces', serif",
                    fontStyle: "italic",
                    fontWeight: 800,
                    fontSize: 96,
                    color: "rgba(248,113,113,.18)",
                    pointerEvents: "none",
                  }}
                >
                  zzz
                </div>
                {[
                  { transform: "rotate(-7deg) translate(-90px,-30px)" },
                  { transform: "rotate(3deg) translate(60px,-50px)" },
                  { transform: "rotate(-2deg) translate(-30px,90px)" },
                ].map((d, i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <div
                      style={{
                        background: "#fff",
                        border: "1.5px solid rgba(90,120,99,.3)",
                        borderRadius: 10,
                        padding: 14,
                        width: 240,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        boxShadow: "0 8px 30px rgba(59,73,83,.12)",
                        transform: d.transform,
                      }}
                    >
                      {[100, 60, 80, 60].map((w, j) => (
                        <div
                          key={j}
                          style={{
                            height: 6,
                            borderRadius: 3,
                            background: COLORS.mint2,
                            width: `${w}%`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: COLORS.slate,
                    color: COLORS.mint,
                    padding: "8px 16px",
                    borderRadius: 30,
                    font: "600 12px/1 Inter",
                    letterSpacing: ".05em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Notes uploaded · rarely opened
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Ch4: Aha ── */}
        <section
          id='c4'
          ref={(el) => {
            sectionRefs.current.c4 = el;
          }}
          style={{
            ...chapterStyle,
            background:
              "radial-gradient(60% 50% at 50% 10%,rgba(251,191,36,.18),transparent 60%), linear-gradient(180deg,#e6f0d4 0%,#EBF4DD 100%)",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <Reveal startVisible>
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: COLORS.amber,
                  display: "inline-grid",
                  placeItems: "center",
                  marginBottom: 24,
                  boxShadow:
                    "0 0 0 8px rgba(251,191,36,.18), 0 0 0 24px rgba(251,191,36,.08)",
                  animation: "pulse 2.4s ease-in-out infinite",
                }}
              >
                <svg
                  width='36'
                  height='36'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke={COLORS.slate}
                  strokeWidth='2.5'
                  strokeLinecap='round'
                >
                  <path d='M9 18h6M10 22h4M12 2v4M4.93 4.93l2.83 2.83M2 12h4M4.93 19.07l2.83-2.83M19.07 4.93l-2.83 2.83M22 12h-4M19.07 19.07l-2.83-2.83' />
                </svg>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                {chapterTag(3, "The shift", true)}
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <h1
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 800,
                  fontSize: "clamp(40px,6.5vw,84px)",
                  lineHeight: 1.02,
                  letterSpacing: "-.035em",
                  margin: "0 0 24px",
                  color: COLORS.slate,
                }}
              >
                What if students could{" "}
                <em
                  style={{
                    fontStyle: "italic",
                    color: COLORS.forest,
                    fontWeight: 600,
                  }}
                >
                  touch
                </em>
                <br />
                the lesson, not just read it?
              </h1>
            </Reveal>
            <Reveal delay={0.24}>
              <p
                style={{
                  fontSize: "clamp(17px,1.6vw,21px)",
                  lineHeight: 1.55,
                  color: "#4a5e62",
                  maxWidth: 640,
                  margin: "0 auto 30px",
                }}
              >
                Not another video. Not another PDF. A{" "}
                <strong>simulation</strong> they could pull, push, slow down and
                break — built from the very chapter their teacher just opened.
              </p>
            </Reveal>
            <svg
              style={{
                margin: "30px auto 0",
                display: "block",
                color: COLORS.forest,
                opacity: 0.6,
              }}
              width='34'
              height='60'
              viewBox='0 0 34 60'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
            >
              <path d='M17 4v48' />
              <path d='m6 42 11 11 11-11' />
            </svg>
          </div>
        </section>

        {/* ── Ch5: Product ── */}
        <section
          id='c5'
          ref={(el) => {
            sectionRefs.current.c5 = el;
          }}
          style={{
            ...chapterStyle,
            minHeight: "auto",
            paddingBottom: 60,
            background: "linear-gradient(180deg,#EBF4DD 0%,#d4e8c9 100%)",
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto", width: "100%" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 60,
                alignItems: "end",
                marginBottom: 40,
              }}
              className='responsive-grid'
            >
              <div>
                <Reveal>{chapterTag(4, "What we built")}</Reveal>
                <Reveal delay={0.08}>
                  <h1
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontWeight: 800,
                      fontSize: "clamp(40px,6.5vw,84px)",
                      lineHeight: 1.02,
                      letterSpacing: "-.035em",
                      margin: 0,
                      color: COLORS.slate,
                    }}
                  >
                    Meet{" "}
                    <em
                      style={{
                        fontStyle: "italic",
                        color: COLORS.forest,
                        fontWeight: 600,
                      }}
                    >
                      PlayableCraft
                      <span style={{ color: COLORS.amber }}>.ai</span>
                    </em>
                  </h1>
                </Reveal>
              </div>
              <Reveal delay={0.16}>
                <p
                  style={{
                    fontSize: "clamp(17px,1.6vw,21px)",
                    lineHeight: 1.55,
                    color: "#4a5e62",
                    margin: 0,
                  }}
                >
                  An AI that turns any textbook chapter into an interactive
                  simulation — with live parameters students can pull, push and
                  break. Try it. The widget on the left is real.
                </p>
              </Reveal>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr .9fr",
                gap: 40,
                alignItems: "start",
              }}
              className='responsive-grid'
            >
              <Reveal delay={0.16}>
                <SimulationDoodle />
              </Reveal>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {PRODUCT_FEATURES.map((f, i) => (
                  <Reveal key={f.title} delay={i * 0.08}>
                    <div
                      className='feat-card'
                      style={{
                        background: "rgba(255,255,255,.7)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(90,120,99,.25)",
                        borderRadius: 16,
                        padding: "18px 20px",
                        display: "flex",
                        gap: 16,
                        transition: "all .25s",
                      }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 10,
                          background: COLORS.mint,
                          border: `1.5px dashed ${COLORS.sage}`,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                          fontFamily: "'Caveat', cursive",
                          color: COLORS.forest,
                          fontSize: 18,
                          fontWeight: 700,
                        }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <h4
                          style={{
                            margin: "0 0 4px",
                            font: "700 16px/1.3 Inter",
                            color: COLORS.slate,
                          }}
                        >
                          {f.title}
                        </h4>
                        <p
                          style={{
                            margin: 0,
                            fontSize: 13.5,
                            color: "#5b6e74",
                            lineHeight: 1.55,
                          }}
                        >
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Ch6: Survey ── */}
        <section
          id='c6'
          ref={(el) => {
            sectionRefs.current.c6 = el;
            surveyRef.current = el;
          }}
          style={{
            ...chapterStyle,
            background:
              "radial-gradient(60% 50% at 80% 30%,rgba(144,171,139,.25),transparent 60%), linear-gradient(180deg,#3B4953 0%,#2C3E50 100%)",
            color: COLORS.mint,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr .9fr",
              gap: 60,
              alignItems: "center",
              maxWidth: 1240,
              margin: "0 auto",
              width: "100%",
            }}
            className='responsive-grid'
          >
            <div>
              <Reveal>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    font: "700 11px/1 Inter",
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    color: COLORS.sage,
                    marginBottom: 20,
                  }}
                >
                  <span
                    style={{
                      display: "inline-grid",
                      placeItems: "center",
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: COLORS.mint,
                      color: COLORS.slate,
                      fontFamily: "'Fraunces', serif",
                      fontWeight: 800,
                      fontSize: 13,
                    }}
                  >
                    5
                  </span>
                  Where you come in
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 800,
                    fontSize: "clamp(40px,6.5vw,84px)",
                    lineHeight: 1.02,
                    letterSpacing: "-.035em",
                    margin: "0 0 24px",
                    color: COLORS.mint,
                  }}
                >
                  We're piloting in{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      color: COLORS.sage,
                      fontWeight: 600,
                    }}
                  >
                    real classrooms.
                  </em>
                  <br />
                  Yours could be one.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p
                  style={{
                    fontSize: "clamp(17px,1.6vw,21px)",
                    lineHeight: 1.55,
                    color: "rgba(235,244,221,.78)",
                    maxWidth: 640,
                    margin: "0 0 28px",
                  }}
                >
                  We're running a 7-day pilot with a small cohort of schools
                  across Assam and the North-East. Free for the cohort. We need
                  your honest feedback — what works, what breaks, what your
                  students actually <em>do</em> with it.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    marginTop: 30,
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    "7-day pilot · free",
                    "SEBA & NCERT support",
                    "12 spots open",
                  ].map((t) => (
                    <span
                      key={t}
                      style={{
                        background: "rgba(235,244,221,.08)",
                        border: "1px solid rgba(144,171,139,.2)",
                        borderRadius: 30,
                        padding: "8px 16px",
                        font: "600 12px/1 Inter",
                        color: COLORS.sage,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#4ade80",
                          display: "inline-block",
                        }}
                      />
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.16}>
              <div
                style={{
                  background: "rgba(235,244,221,.05)",
                  border: "1px solid rgba(144,171,139,.3)",
                  borderRadius: 20,
                  padding: 30,
                  backdropFilter: "blur(10px)",
                }}
              >
                <SurveyCard />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer
        style={{
          background: COLORS.slate,
          color: "rgba(235,244,221,.7)",
          padding: "28px 6vw",
          textAlign: "center",
          fontSize: 13,
          borderTop: "1px solid rgba(144,171,139,.2)",
        }}
      >
        © 2025 Course90 · PlayableCraft.ai ·{" "}
        <a
          href='https://wa.me/919101035038'
          target='_blank'
          rel='noopener noreferrer'
          style={{ color: COLORS.sage, textDecoration: "none" }}
        >
          WhatsApp +91 9101 035 038
        </a>
      </footer>

      <ChatWidget
        onSurveyScroll={() =>
          sectionRefs.current.c6?.scrollIntoView({ behavior: "smooth" })
        }
      />
    </>
  );
};

export default Story;
