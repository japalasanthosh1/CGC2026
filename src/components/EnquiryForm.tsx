"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const OFFICIAL_EMAIL = "commonground2026team@gmail.com";

const INTEREST_OPTIONS = [
  "Corporate sponsorships",
  "Startup incubation & investor connect",
  "Technology collaboration",
  "Student initiatives (First Wave)",
  "International business collaboration",
  "Innovation ecosystem partnerships",
  "Industry engagement",
];

export function ContactEnquiryForm() {
  const interest = useSearchParams().get("interest") ?? undefined;
  return <EnquiryForm key={interest} defaultInterest={interest} />;
}

export function EnquiryForm({ defaultInterest = "Corporate sponsorships" }: { defaultInterest?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(
    INTEREST_OPTIONS.includes(defaultInterest) ? defaultInterest : INTEREST_OPTIONS[0]
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const buildPayload = () => {
    const subject = `[Common Ground Enquiry] ${interest} — ${org || name}`;
    const body = [
      `Full Name: ${name}`,
      `Organisation: ${org}`,
      `Designation: ${designation}`,
      `Professional Email: ${email}`,
      `Area of Interest: ${interest}`,
      "",
      "Message:",
      message,
    ].join("\n");
    return { subject, body };
  };

  const handleOpenMail = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildPayload();
    setStatus(
      `Opening your email application addressed to ${OFFICIAL_EMAIL}. Send the drafted email to complete your enquiry.`
    );
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    if (!formRef.current?.reportValidity()) return;
    const { subject, body } = buildPayload();
    try {
      await navigator.clipboard.writeText(`To: ${OFFICIAL_EMAIL}\nSubject: ${subject}\n\n${body}`);
      setStatus(`Enquiry draft copied to clipboard. Send directly to ${OFFICIAL_EMAIL}.`);
    } catch {
      setStatus(`Please write directly to ${OFFICIAL_EMAIL}.`);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleOpenMail}
      style={{
        background: "var(--cg-surface)",
        border: "1px solid var(--cg-border)",
        borderRadius: "26px",
        padding: "clamp(1.5rem, 3vw, 2.5rem)",
        boxShadow: "0 12px 32px rgba(17, 20, 26, 0.05)",
      }}
    >
      <h2 style={{ fontSize: "1.55rem", margin: "0 0 0.35rem", letterSpacing: "-0.02em" }}>
        Partnership Enquiry
      </h2>
      <p style={{ margin: "0 0 1.5rem", fontSize: "0.92rem", color: "var(--cg-ink-muted)" }}>
        Prepare a direct enquiry addressed to {OFFICIAL_EMAIL}.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
          gap: "1rem",
        }}
      >
        <label htmlFor="enquiry-name" style={{ display: "grid", gap: "0.35rem", fontSize: "0.86rem", fontWeight: 600 }}>
          <span>Full name</span>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
        </label>

        <label htmlFor="enquiry-org" style={{ display: "grid", gap: "0.35rem", fontSize: "0.86rem", fontWeight: 600 }}>
          <span>Organisation</span>
          <input
            id="enquiry-org"
            name="organisation"
            type="text"
            required
            autoComplete="organization"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            style={inputStyle}
          />
        </label>

        <label htmlFor="enquiry-designation" style={{ display: "grid", gap: "0.35rem", fontSize: "0.86rem", fontWeight: 600 }}>
          <span>Designation</span>
          <input
            id="enquiry-designation"
            name="designation"
            type="text"
            required
            autoComplete="organization-title"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            style={inputStyle}
          />
        </label>

        <label htmlFor="enquiry-email" style={{ display: "grid", gap: "0.35rem", fontSize: "0.86rem", fontWeight: 600 }}>
          <span>Professional email</span>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
        </label>
      </div>

      <label htmlFor="enquiry-interest" style={{ display: "grid", gap: "0.35rem", fontSize: "0.86rem", fontWeight: 600, marginTop: "1rem" }}>
        <span>Area of interest</span>
        <select id="enquiry-interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} style={inputStyle}>
          {INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor="enquiry-message" style={{ display: "grid", gap: "0.35rem", fontSize: "0.86rem", fontWeight: 600, marginTop: "1rem" }}>
        <span>Message</span>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your organisation’s goals, initiative interest or timeline."
          style={inputStyle}
        />
      </label>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.4rem" }}>
        <button type="submit" className="pill-btn pill-btn-blue pill-btn-lg">
          Open in Email Client
        </button>
        <button type="button" onClick={handleCopyDraft} className="pill-btn pill-btn-outline pill-btn-lg">
          Copy Enquiry Draft
        </button>
      </div>

      {status && (
        <p role="status" style={{ margin: "1rem 0 0", fontSize: "0.9rem", color: "var(--cg-blue)", fontWeight: 500 }}>
          {status}
        </p>
      )}
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  minWidth: 0,
  padding: "0.75rem 0.95rem",
  borderRadius: "12px",
  border: "1px solid var(--cg-border-strong)",
  background: "var(--cg-canvas)",
  fontFamily: "inherit",
  fontSize: "1rem",
  color: "var(--cg-ink)",
};
