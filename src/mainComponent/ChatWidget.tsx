// ─── Chat widget ──────────────────────────────────────────────────────────────

import { Message } from "./story.types";
import { useCallback, useEffect, useRef, useState } from "react";
import { fmtTime, uid } from "./helpers";
import { CHAT_SYSTEM, COLORS, QUICK_REPLIES_INITIAL } from "./Constants";

export const ChatWidget: React.FC<{ onSurveyScroll: () => void }> = ({
  onSurveyScroll,
}) => {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [quickReplies, setQuickReplies] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const conversation = useRef<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const assistantCount = useRef(0);

  const scrollBottom = useCallback(() => {
    setTimeout(() => {
      bodyRef.current?.scrollTo({
        top: bodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 50);
  }, []);

  const pushMsg = useCallback(
    (role: "user" | "assistant", content: string) => {
      const msg: Message = { id: uid(), role, content, timestamp: new Date() };
      setMessages((prev) => [...prev, msg]);
      conversation.current.push({ role, content });
      if (role === "assistant") assistantCount.current++;
      scrollBottom();
    },
    [scrollBottom],
  );

  const startChat = useCallback(() => {
    if (started) return;
    setStarted(true);
    setTimeout(() => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        pushMsg(
          "assistant",
          "Hi! I'm Pia 👋 I help schools get set up with PlayableCraft. We're running a free 7-day pilot for SEBA & NCERT schools — happy to answer anything.",
        );
        setQuickReplies([...QUICK_REPLIES_INITIAL]);
        scrollBottom();
      }, 1100);
    }, 300);
  }, [started, pushMsg, scrollBottom]);

  const handleSend = useCallback(
    async (text: string) => {
      text = text.trim();
      if (!text || loading) return;
      setInput("");
      setQuickReplies([]);

      if (
        text === "Take me to the pilot form" ||
        text === "Apply for the pilot"
      ) {
        setOpen(false);
        onSurveyScroll();
        return;
      }
      if (text === "Talk on WhatsApp") {
        window.open(
          "https://wa.me/919101035038?text=" +
            encodeURIComponent(
              "Hi! I saw the PlayableCraft pilot and have a question.",
            ),
          "_blank",
        );
        return;
      }

      pushMsg("user", text);
      setLoading(true);

      try {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 200,
            system: CHAT_SYSTEM,
            messages: conversation.current,
          }),
        });
        const data = (await res.json()) as {
          content: Array<{ type: string; text?: string }>;
        };
        const reply = data.content?.find((b) => b.type === "text")?.text ?? "";
        pushMsg(
          "assistant",
          reply || "Hmm, I lost that one. Could you try again?",
        );
        if (assistantCount.current === 2) {
          setQuickReplies(["Take me to the pilot form", "Talk on WhatsApp"]);
          scrollBottom();
        }
      } catch {
        pushMsg(
          "assistant",
          "I'm having trouble reaching the server. You can reach us directly on WhatsApp at +91 9101 035 038, or scroll down to the pilot form.",
        );
      } finally {
        setLoading(false);
      }
    },
    [loading, pushMsg, scrollBottom, onSurveyScroll],
  );

  const toggleOpen = useCallback(
    (val?: boolean) => {
      setOpen((prev) => {
        const next = val !== undefined ? val : !prev;
        if (next) {
          startChat();
          setTimeout(() => inputRef.current?.focus(), 300);
          setShowToast(false);
        }
        return next;
      });
    },
    [startChat],
  );

  // Auto-open after delay
  useEffect(() => {
    const t1 = setTimeout(() => setShowToast(true), 1200);
    const t2 = setTimeout(() => {
      setShowToast(false);
      toggleOpen(true);
    }, 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Toast */}
      <div
        style={{
          position: "fixed",
          bottom: 90,
          right: 90,
          zIndex: 198,
          background: "#fff",
          color: COLORS.slate,
          padding: "14px 18px 14px 14px",
          borderRadius: 14,
          boxShadow: "0 12px 32px rgba(59,73,83,.18)",
          border: "1px solid rgba(90,120,99,.2)",
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
          maxWidth: 260,
          font: "400 13px/1.5 Inter",
          transform: showToast ? "none" : "translateY(20px)",
          opacity: showToast ? 1 : 0,
          pointerEvents: showToast ? "auto" : "none",
          transition: "all .3s ease",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: COLORS.forest,
            color: COLORS.mint,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            fontFamily: "'Fraunces', serif",
            fontWeight: 800,
            fontSize: 13,
          }}
        >
          P
        </div>
        <div>
          <strong
            style={{ display: "block", marginBottom: 2, fontWeight: 700 }}
          >
            Hi! 👋 I'm Pia.
          </strong>
          Got a question about the school pilot? I can help right now.
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => toggleOpen()}
        aria-label={open ? "Close chat" : "Open chat"}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 200,
          width: 58,
          height: 58,
          borderRadius: "50%",
          background: COLORS.slate,
          border: `2px solid ${COLORS.forest}`,
          color: COLORS.mint,
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
          boxShadow: "0 8px 28px rgba(59,73,83,.4)",
          transition: "all .2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.forest;
          e.currentTarget.style.transform = "scale(1.06)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = COLORS.slate;
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: -4,
            borderRadius: "50%",
            border: `2px solid ${COLORS.forest}`,
            opacity: 0,
            animation: "fabpulse 2.2s ease-out infinite",
          }}
        />
        {open ? (
          <svg
            width='22'
            height='22'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.4'
            strokeLinecap='round'
          >
            <path d='M18 6 6 18' />
            <path d='m6 6 12 12' />
          </svg>
        ) : (
          <svg
            width='22'
            height='22'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
          >
            <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
          </svg>
        )}
      </button>

      {/* Panel */}
      {open && (
        <aside
          role='dialog'
          aria-label='PlayableCraft chat'
          style={{
            position: "fixed",
            bottom: 96,
            right: 24,
            zIndex: 199,
            width: 380,
            maxWidth: "calc(100vw - 32px)",
            height: 560,
            maxHeight: "calc(100vh - 130px)",
            background: "#1E272E",
            border: `1.5px solid ${COLORS.forest}`,
            borderRadius: 18,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 16px 50px rgba(0,0,0,.4)",
          }}
        >
          {/* Head */}
          <div
            style={{
              background: COLORS.slate,
              borderBottom: `1px solid ${COLORS.forest}`,
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: COLORS.forest,
                display: "grid",
                placeItems: "center",
                color: COLORS.mint,
                fontFamily: "'Fraunces', serif",
                fontWeight: 800,
                fontSize: 14,
                flexShrink: 0,
              }}
            >
              P
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ font: "600 14px/1.2 Inter", color: COLORS.mint }}>
                Pia · PlayableCraft
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  font: "400 11px/1 Inter",
                  color: COLORS.sage,
                  marginTop: 3,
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
                Online · usually replies in a few seconds
              </div>
            </div>
            <button
              onClick={() => toggleOpen(false)}
              aria-label='Close chat'
              style={{
                background: "transparent",
                border: "none",
                color: COLORS.sage,
                cursor: "pointer",
                padding: 4,
                display: "grid",
                placeItems: "center",
                borderRadius: 6,
              }}
            >
              <svg
                width='16'
                height='16'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2.4'
                strokeLinecap='round'
              >
                <path d='M18 6 6 18' />
                <path d='m6 6 12 12' />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div
            ref={bodyRef}
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 14,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: "flex",
                  flexDirection: msg.role === "user" ? "row-reverse" : "row",
                  alignItems: "flex-end",
                  gap: 8,
                  animation: "msgin .3s ease-out",
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    color: COLORS.mint,
                    flexShrink: 0,
                    font: "700 11px Inter",
                    background:
                      msg.role === "assistant" ? COLORS.forest : COLORS.slate,
                    border: `1px solid ${msg.role === "assistant" ? COLORS.sage : COLORS.forest}`,
                  }}
                >
                  {msg.role === "assistant" ? (
                    "P"
                  ) : (
                    <svg
                      width='12'
                      height='12'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                    >
                      <circle cx='12' cy='8' r='4' />
                      <path d='M4 21a8 8 0 0 1 16 0' />
                    </svg>
                  )}
                </div>
                <div style={{ maxWidth: "78%" }}>
                  <div
                    style={{
                      background:
                        msg.role === "user" ? COLORS.forest : COLORS.slate2,
                      color: COLORS.mint,
                      padding: "9px 13px",
                      font: "400 13px/1.55 Inter",
                      borderRadius:
                        msg.role === "user"
                          ? "14px 14px 4px 14px"
                          : "14px 14px 14px 4px",
                      border: `1px solid ${msg.role === "user" ? COLORS.sage : "rgba(90,120,99,.25)"}`,
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {msg.content}
                  </div>
                  <div
                    style={{
                      font: "400 10px/1 Inter",
                      color: COLORS.sage,
                      marginTop: 3,
                      textAlign: msg.role === "user" ? "right" : "left",
                      opacity: 0.7,
                    }}
                  >
                    {fmtTime(msg.timestamp)}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    background: COLORS.forest,
                    border: `1px solid ${COLORS.sage}`,
                    display: "grid",
                    placeItems: "center",
                    color: COLORS.mint,
                    font: "700 11px Inter",
                    flexShrink: 0,
                  }}
                >
                  P
                </div>
                <div
                  style={{
                    background: COLORS.slate2,
                    border: "1px solid rgba(90,120,99,.25)",
                    borderRadius: "14px 14px 14px 4px",
                    padding: "11px 14px",
                    display: "flex",
                    gap: 4,
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: COLORS.sage,
                        display: "inline-block",
                        animation: `bounce 1.2s ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {quickReplies.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  paddingLeft: 34,
                }}
              >
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setQuickReplies([]);
                      handleSend(q);
                    }}
                    style={{
                      background: "rgba(144,171,139,.1)",
                      color: COLORS.sage,
                      border: "1px solid rgba(144,171,139,.3)",
                      borderRadius: 18,
                      padding: "7px 13px",
                      font: "600 11.5px/1 Inter",
                      cursor: "pointer",
                      transition: "all .15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = COLORS.forest;
                      e.currentTarget.style.color = COLORS.mint;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(144,171,139,.1)";
                      e.currentTarget.style.color = COLORS.sage;
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div
            style={{
              borderTop: `1px solid ${COLORS.forest}`,
              background: COLORS.slate,
              padding: "10px 12px",
              display: "flex",
              gap: 8,
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(input);
                }
              }}
              placeholder='Type your message…'
              autoComplete='off'
              style={{
                flex: 1,
                background: COLORS.slate2,
                border: "1px solid rgba(144,171,139,.3)",
                borderRadius: 10,
                color: COLORS.mint,
                padding: "10px 12px",
                font: "400 13px Inter",
                outline: "none",
                transition: "border-color .15s",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = COLORS.sage;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(144,171,139,.3)";
              }}
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim() || loading}
              aria-label='Send'
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background:
                  !input.trim() || loading
                    ? "rgba(144,171,139,.3)"
                    : COLORS.forest,
                border: "none",
                color: COLORS.mint,
                display: "grid",
                placeItems: "center",
                cursor: !input.trim() || loading ? "not-allowed" : "pointer",
                transition: "all .15s",
                flexShrink: 0,
              }}
            >
              <svg
                width='16'
                height='16'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
              >
                <path d='m22 2-7 20-4-9-9-4Z' />
                <path d='M22 2 11 13' />
              </svg>
            </button>
          </div>
        </aside>
      )}

      <style>{`
        @keyframes fabpulse { 0% { opacity:.7; transform:scale(.9); } 100% { opacity:0; transform:scale(1.4); } }
        @keyframes msgin { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
        @keyframes bounce { 0%,100% { transform:translateY(0); opacity:.5; } 50% { transform:translateY(-4px); opacity:1; } }
      `}</style>
    </>
  );
};
