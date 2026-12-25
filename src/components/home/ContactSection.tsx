"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const inquiryTypes = [
  "General Question",
  "Preschool / Bulk Orders",
  "Bookstore / Wholesale",
  "Media & Collaborations",
] as const;

type InquiryType = (typeof inquiryTypes)[number];

type FormState = {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  company: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  inquiryType: inquiryTypes[0],
  message: "",
  company: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmed, setConfirmed] = useState({ name: "", email: "", inquiryType: "" });

  function validate(values: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (name.length < 2 || name.length > 120) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 12 || message.length > 3000) {
      nextErrors.message = "Please share a little more detail so we can help.";
    }
    return nextErrors;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          inquiryType: form.inquiryType,
          message: form.message.trim(),
          company: form.company,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fieldErrors?: Partial<Record<keyof FormState, string>> }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setSubmitError(
          result?.error ?? "We couldn't save your inquiry right now. Please try again in a moment.",
        );
        return;
      }

      setConfirmed({
        name: form.name.trim(),
        email: form.email.trim(),
        inquiryType: form.inquiryType,
      });
      setSubmitted(true);
    } catch {
      setSubmitError("We couldn't save your inquiry right now. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 bg-white/70 py-16 md:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
            Contact & business inquiries
          </p>
          <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
            Questions from parents, teachers, and booksellers.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Parents, educators, and booksellers can send a note directly from this form.
            Share a general question, a preschool or bulk order, a wholesale request, or a
            media collaboration, and we will review it with care.
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Read how enquiry details are handled in the{" "}
            <Link href="/privacy" className="font-semibold text-navy underline">
              Privacy Policy
            </Link>
            .
          </p>
          <ul className="mt-6 space-y-3 text-sm text-navy">
            <li className="paper-card rounded-2xl px-4 py-3">
              Parents: which book fits a 3-, 4-, or 5-year-old?
            </li>
            <li className="paper-card rounded-2xl px-4 py-3">
              Educators: classroom sets and learning progression.
            </li>
            <li className="paper-card rounded-2xl px-4 py-3">
              Wholesale: bulk copies for schools, shops, or events.
            </li>
          </ul>
        </div>

        <div className="paper-card rounded-[1.8rem] p-6 md:p-8">
          {submitted ? (
            <div role="status" aria-live="polite" className="rounded-3xl bg-cream p-6">
              <h3 className="display-font text-2xl text-navy">Thank you, {confirmed.name}!</h3>
              <p className="mt-3 leading-7 text-muted">
                Your {confirmed.inquiryType} inquiry has been received. We&apos;ll review it and
                follow up at {confirmed.email}.
              </p>
              <button
                type="button"
                className="mt-5 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white"
                onClick={() => {
                  setSubmitted(false);
                  setForm(emptyForm);
                  setErrors({});
                  setSubmitError("");
                }}
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={onSubmit} noValidate>
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, company: event.target.value }))
                  }
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="name" className="text-sm font-bold text-navy">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-navy/15 bg-cream px-4 py-3"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1 text-sm text-coral-deep">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-bold text-navy">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-navy/15 bg-cream px-4 py-3"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1 text-sm text-coral-deep">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <fieldset>
                <legend className="text-sm font-bold text-navy">Inquiry type</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {inquiryTypes.map((type) => {
                    const selected = form.inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setForm((current) => ({ ...current, inquiryType: type }))}
                        className={`rounded-full px-3 py-2 text-xs font-bold transition ${
                          selected
                            ? "bg-navy text-white"
                            : "border border-navy/15 bg-cream text-navy"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="message" className="text-sm font-bold text-navy">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, message: event.target.value }))
                  }
                  className="mt-2 w-full rounded-2xl border border-navy/15 bg-cream px-4 py-3"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1 text-sm text-coral-deep">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {submitError ? (
                <p role="alert" aria-live="polite" className="rounded-2xl bg-cream px-4 py-3 text-sm text-coral-deep">
                  {submitError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-coral-deep px-6 py-3 text-sm font-bold text-white hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 dark:text-[#0B1526] dark:hover:bg-coral-deep dark:hover:text-[#0B1526]"
              >
                {sending ? "Sending inquiry..." : "Send inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
