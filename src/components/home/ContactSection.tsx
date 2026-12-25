"use client";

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
};

const emptyForm: FormState = {
  name: "",
  email: "",
  inquiryType: inquiryTypes[0],
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 12) {
      nextErrors.message = "Please share a little more detail so we can help.";
    }
    return nextErrors;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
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
            Use this form for general questions, preschool or bulk orders, bookstore wholesale,
            or media collaborations. This page checks your note on the device and shows a
            confirmation here. It does not send email from a server.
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
            <div role="status" className="rounded-3xl bg-cream p-6">
              <h3 className="display-font text-2xl text-navy">Thank you, {form.name}.</h3>
              <p className="mt-3 leading-7 text-muted">
                Your {form.inquiryType.toLowerCase()} note is ready. This website does not send
                messages automatically, so please keep a copy of your inquiry if you need to
                follow up later.
              </p>
              <button
                type="button"
                className="mt-5 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white"
                onClick={() => {
                  setSubmitted(false);
                  setForm(emptyForm);
                }}
              >
                Write another note
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={onSubmit} noValidate>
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

              <button
                type="submit"
                className="rounded-full bg-coral-deep px-6 py-3 text-sm font-bold text-white hover:bg-navy"
              >
                Confirm inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
