"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Enter your name.";
    if (!email.trim() || !email.includes("@")) {
      next.email = "Enter a valid email address.";
    }
    if (!message.trim()) next.message = "Write a brief message.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  if (submitted) {
    return (
      <div className="py-6">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div>
            <p className="text-base font-semibold text-[#14171A]">
              Message recorded
            </p>
            <p className="mt-1 text-sm text-[#5B6470]">
              This is a client-side demo form — no email was dispatched. You can
              email Gaurav directly at kumar.gaurav.yadav2007@gmail.com.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 cursor-pointer text-sm font-medium text-[#0047AB] hover:underline"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-[#14171A]"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
        />
        {errors.name && (
          <p className="text-xs text-[#B91C1C]">{errors.name}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-[#14171A]"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
        />
        {errors.email && (
          <p className="text-xs text-[#B91C1C]">{errors.email}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#14171A]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
        />
        {errors.message && (
          <p className="text-xs text-[#B91C1C]">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="cursor-pointer rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#272C32]"
      >
        Send message
      </button>
    </form>
  );
}
