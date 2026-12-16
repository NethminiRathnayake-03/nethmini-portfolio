"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm({ to }: { to: string }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="cream-card space-y-4 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = String(f.get("subject") || "Hello from your portfolio");
        const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <div>
        <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium">
          Your name
        </label>
        <input id="cf-name" name="name" required autoComplete="name" className="field" placeholder="Jane Perera" />
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium">
          Your email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder="jane@company.com"
        />
      </div>
      <div>
        <label htmlFor="cf-subject" className="mb-1.5 block text-sm font-medium">
          Subject
        </label>
        <input id="cf-subject" name="subject" className="field" placeholder="Internship opportunity" />
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium">
          Your message
        </label>
        <textarea id="cf-message" name="message" required className="field" placeholder="Tell me about the role or project…" />
      </div>
      <button type="submit" className="btn btn-solid w-full">
        <Send size={16} aria-hidden="true" /> Send message
      </button>
      <p className="text-center text-sm text-ink/60" aria-live="polite">
        {sent
          ? "Your email app should open with the message ready to send."
          : "This opens your email app with the message filled in."}
      </p>
    </form>
  );
}
