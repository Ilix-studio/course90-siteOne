// ─── Survey form ──────────────────────────────────────────────────────────────
import { useState } from "react";
import { SurveyForm } from "./story.types";
import { COLORS } from "./Constants";

export const SurveyCard: React.FC = () => {
  const [form, setForm] = useState<SurveyForm>({
    name: "",
    role: "",
    school: "",
    board: "",
    students: "",
    email: "",
    phone: "",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set =
    (key: keyof SurveyForm) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `New PlayableCraft pilot application:\n\nName: ${form.name}\nRole: ${form.role}\nSchool: ${form.school}\nBoard: ${form.board}\nStudents: ${form.students}\nEmail: ${form.email}\nPhone: ${form.phone}\nFirst subject: ${form.note}`,
    );
    setSubmitted(true);
    // Optionally: window.open(`https://wa.me/919101035038?text=${message}`, "_blank");
    void message; // suppress unused warning if not using WA redirect immediately
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(0,0,0,.2)",
    border: "1px solid rgba(144,171,139,.25)",
    borderRadius: 10,
    padding: "12px 14px",
    color: COLORS.mint,
    font: "400 14px/1.4 Inter",
    outline: "none",
    width: "100%",
    fontFamily: "inherit",
    transition: "border-color .15s, background .15s",
    boxSizing: "border-box",
  };

  if (submitted) {
    const waUrl = `https://wa.me/919101035038?text=${encodeURIComponent(
      `New PlayableCraft pilot application:\n\nName: ${form.name}\nRole: ${form.role}\nSchool: ${form.school}\nBoard: ${form.board}\nStudents: ${form.students}\nEmail: ${form.email}\nPhone: ${form.phone}\nFirst subject: ${form.note}`,
    )}`;
    return (
      <div style={{ textAlign: "center", padding: "30px 10px" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "rgba(74,222,128,.18)",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 16px",
            border: "2px solid #4ade80",
          }}
        >
          <svg
            width='28'
            height='28'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#4ade80'
            strokeWidth='2.5'
            strokeLinecap='round'
          >
            <path d='M20 6 9 17l-5-5' />
          </svg>
        </div>
        <h3
          style={{
            margin: "0 0 8px",
            color: COLORS.mint,
            font: "700 20px Inter",
          }}
        >
          Thanks, {form.name.split(" ")[0]}!
        </h3>
        <p
          style={{
            margin: "0 0 18px",
            color: "rgba(144,171,139,.85)",
            font: "400 14px/1.5 Inter",
          }}
        >
          Application received for{" "}
          <strong style={{ color: COLORS.mint }}>{form.school}</strong>. Our
          team will reach out within 48 hours.
        </p>
        <a
          href={waUrl}
          target='_blank'
          rel='noopener noreferrer'
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#25D366",
            color: "#fff",
            padding: "11px 22px",
            borderRadius: 10,
            font: "700 13px Inter",
            textDecoration: "none",
          }}
        >
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 0 }}
    >
      <h3
        style={{
          margin: "0 0 6px",
          font: "700 20px/1.2 Inter",
          color: COLORS.mint,
        }}
      >
        Apply to the school pilot
      </h3>
      <p
        style={{
          margin: "0 0 22px",
          fontSize: 13,
          color: "rgba(144,171,139,.8)",
        }}
      >
        Takes ~2 minutes. We'll reach out within 48 hours.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 14,
        }}
      >
        {[
          {
            label: "Your name",
            id: "name",
            type: "text",
            placeholder: "Full name",
          },
        ].map((f) => (
          <div
            key={f.id}
            style={{ display: "flex", flexDirection: "column", gap: 6 }}
          >
            <label
              style={{
                font: "600 11px/1 Inter",
                letterSpacing: ".08em",
                textTransform: "uppercase",
                color: COLORS.sage,
              }}
            >
              {f.label}
            </label>
            <input
              type={f.type}
              required
              placeholder={f.placeholder}
              value={form[f.id as keyof SurveyForm]}
              onChange={set(f.id as keyof SurveyForm)}
              style={inputStyle}
            />
          </div>
        ))}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            style={{
              font: "600 11px/1 Inter",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: COLORS.sage,
            }}
          >
            Your role
          </label>
          <select
            required
            value={form.role}
            onChange={set("role")}
            style={{
              ...inputStyle,
              color: form.role ? COLORS.mint : "rgba(144,171,139,.5)",
            }}
          >
            <option value=''>Select…</option>
            <option>Principal / Director</option>
            <option>Teacher</option>
            <option>HOD / Subject Lead</option>
            <option>EdTech Coordinator</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          marginBottom: 14,
        }}
      >
        <label
          style={{
            font: "600 11px/1 Inter",
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: COLORS.sage,
          }}
        >
          School / institution
        </label>
        <input
          type='text'
          required
          placeholder='e.g. Don Bosco High School, Guwahati'
          value={form.school}
          onChange={set("school")}
          style={inputStyle}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            style={{
              font: "600 11px/1 Inter",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: COLORS.sage,
            }}
          >
            Board
          </label>
          <select
            required
            value={form.board}
            onChange={set("board")}
            style={{
              ...inputStyle,
              color: form.board ? COLORS.mint : "rgba(144,171,139,.5)",
            }}
          >
            <option value=''>Select…</option>
            <option>SEBA (Assam)</option>
            <option>NCERT / CBSE</option>
            <option>ICSE</option>
            <option>State board (other)</option>
          </select>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            style={{
              font: "600 11px/1 Inter",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: COLORS.sage,
            }}
          >
            # Students (Cl. 9–12)
          </label>
          <input
            type='number'
            min={1}
            required
            placeholder='e.g. 220'
            value={form.students}
            onChange={set("students")}
            style={inputStyle}
          />
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            style={{
              font: "600 11px/1 Inter",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: COLORS.sage,
            }}
          >
            Email
          </label>
          <input
            type='email'
            required
            placeholder='you@school.edu'
            value={form.email}
            onChange={set("email")}
            style={inputStyle}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            style={{
              font: "600 11px/1 Inter",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: COLORS.sage,
            }}
          >
            Phone (WhatsApp)
          </label>
          <input
            type='tel'
            required
            placeholder='10-digit mobile'
            pattern='[6-9][0-9]{9}'
            value={form.phone}
            onChange={set("phone")}
            style={inputStyle}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          marginBottom: 14,
        }}
      >
        <label
          style={{
            font: "600 11px/1 Inter",
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: COLORS.sage,
          }}
        >
          What subject would you trial first? (optional)
        </label>
        <textarea
          placeholder='e.g. Class 11 Physics — Motion in a plane'
          value={form.note}
          onChange={set("note")}
          style={{ ...inputStyle, minHeight: 78, resize: "vertical" }}
        />
      </div>

      <button
        type='submit'
        style={{
          width: "100%",
          background: COLORS.mint,
          color: COLORS.slate,
          border: "none",
          cursor: "pointer",
          padding: 14,
          borderRadius: 12,
          font: "700 14px/1 Inter",
          transition: "all .2s",
          marginTop: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = COLORS.mint;
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Apply for the pilot
        <svg
          width='16'
          height='16'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2.5'
          strokeLinecap='round'
        >
          <path d='M5 12h14' />
          <path d='m12 5 7 7-7 7' />
        </svg>
      </button>
    </form>
  );
};
