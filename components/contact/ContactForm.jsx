"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send } from "lucide-react";
import { siteConfig } from "@/lib/content/site";

const intents = [
  {
    value: "join",
    label: "Join the Collaborative",
    subject: "Join the Collaborative Action for Childcare",
  },
  {
    value: "partner",
    label: "Partner With Us",
    subject: "Partnership enquiry — Collaborative Action for Childcare",
  },
  {
    value: "twg",
    label: "Join a Technical Working Group",
    subject: "TWG interest — Collaborative Action for Childcare",
  },
  {
    value: "media",
    label: "Media / Press",
    subject: "Media enquiry — Collaborative Action for Childcare",
  },
  {
    value: "other",
    label: "Other",
    subject: "Message to Collaborative Action for Childcare",
  },
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialIntent = useMemo(() => {
    const fromQuery = searchParams.get("intent");
    return intents.some((item) => item.value === fromQuery)
      ? fromQuery
      : "join";
  }, [searchParams]);

  const [intent, setIntent] = useState(initialIntent);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(
    () => intents.find((item) => item.value === initialIntent)?.subject || ""
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onIntentChange = (value) => {
    setIntent(value);
    const match = intents.find((item) => item.value === value);
    if (match) setSubject(match.subject);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please complete all fields before sending.");
      return;
    }

    const intentLabel =
      intents.find((item) => item.value === intent)?.label || intent;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Intent: ${intentLabel}`,
      "",
      message.trim(),
    ].join("\n");

    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="intent" className="mb-1 block text-sm font-medium">
          How can we help?
        </label>
        <select
          id="intent"
          name="intent"
          value={intent}
          onChange={(e) => onIntentChange(e.target.value)}
          className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
        >
          {intents.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="fullName" className="mb-1 block text-sm font-medium">
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
          required
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Reason for reaching out"
          className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
          required
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
          required
        />
      </div>

      {error ? (
        <p className="text-sm text-[var(--brand)]" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--brand)] px-8 py-3 font-medium text-white transition hover:bg-[var(--brand-hover)]"
      >
        <Send className="h-4 w-4" />
        Submit Message
      </button>

      <p className="text-xs text-black/50">
        Submitting opens your email client with a pre-filled message to{" "}
        {siteConfig.email}.
      </p>
    </form>
  );
}
