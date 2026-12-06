"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="field">
          <label htmlFor="cf-name">Your name</label>
          <input
            id="cf-name"
            name="name"
            className="input"
            placeholder="Jane Doe"
            autoComplete="name"
            maxLength={80}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Your email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            className="input"
            placeholder="jane@company.com"
            autoComplete="email"
            maxLength={120}
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-subject">Subject</label>
        <input
          id="cf-subject"
          name="subject"
          className="input"
          placeholder="Internship opportunity"
          maxLength={120}
        />
      </div>

      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          className="input"
          placeholder="Tell me about the role or project..."
          maxLength={3000}
          required
        />
      </div>

      {/* honeypot: hidden from people, bots fill it */}
      <input
        name="company"
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button type="submit" className="send-btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message ↗"}
      </button>

      <p role="status" aria-live="polite" className="form-status">
        {status === "sent" && "Thanks! Your message is on its way. I'll reply soon."}
        {status === "error" && error}
      </p>
    </form>
  );
}