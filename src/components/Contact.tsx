"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT_CONTENT } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmissionState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent"; message: string }
  | { kind: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<FormState>>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    kind: "idle",
  });

  const validate = (): boolean => {
    const errors: Partial<FormState> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please enter a subject.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please enter a message of at least 10 characters.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmission({ kind: "submitting" });

    try {
      const formData = new FormData(e.currentTarget);
      formData.set("access_key", CONTACT_CONTENT.web3forms.accessKey);
      formData.set("from_name", "Venkat Nalla Portfolio");
      formData.set("name", form.name.trim());
      formData.set("email", form.email.trim());
      formData.set("subject", form.subject.trim());
      formData.set("message", form.message.trim());

      const response = await fetch(CONTACT_CONTENT.web3forms.endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const contentType = response.headers.get("content-type") ?? "";
      let data: { success?: boolean; message?: string } = {};

      if (contentType.includes("application/json")) {
        data = (await response.json()) as {
          success?: boolean;
          message?: string;
        };
      }

      if (response.ok && data.success) {
        setSubmission({
          kind: "sent",
          message:
            "Thank you for reaching out. Your message has been sent successfully.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
        return;
      }

      setSubmission({
        kind: "error",
        message:
          data.message ??
          `Unable to deliver via Web3Forms (HTTP ${response.status}). Please email venkatnalla@wwi.org.in directly.`,
      });
    } catch {
      setSubmission({
        kind: "error",
        message:
          "Network or browser privacy blocker prevented reaching Web3Forms. Please email venkatnalla@wwi.org.in directly.",
      });
    }
  };

  const mailtoFallbackHref = `mailto:venkatnalla@wwi.org.in?subject=${encodeURIComponent(
    form.subject.trim() || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  return (
    <section id="contact" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
            07 — {CONTACT_CONTENT.heading}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative & Social Links */}
          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <h2 className="text-3xl font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-4xl">
                &ldquo;{CONTACT_CONTENT.subheading}&rdquo;
              </h2>
              <p className="mt-6 text-base leading-[1.75] text-[#555555]">
                {CONTACT_CONTENT.intro}
              </p>
              <p className="mt-4 text-base font-medium leading-[1.6] text-[#111111]">
                &ldquo;{CONTACT_CONTENT.closingLine}&rdquo;
              </p>
            </Reveal>

            {/* Social & Official Channels */}
            <Reveal delay={0.14}>
              <div className="mt-12 border-t border-[#E8E8E8]">
                {CONTACT_CONTENT.socialLinks.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 border-b border-[#E8E8E8] py-4"
                  >
                    <span className="font-mono text-xs tracking-[0.16em] text-[#777777] uppercase">
                      {item.label}
                    </span>

                    {item.href && !item.isPlaceholder ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] underline decoration-[#E8E8E8] underline-offset-4 transition-colors hover:decoration-[#111111]"
                      >
                        <span>{item.displayValue}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-[#777777]">
                        {item.displayValue}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Minimal Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#E8E8E8] bg-[#F5F5F5]/40 p-7 sm:p-10"
              >
                {/* Web3Forms metadata & honeypot fields */}
                <input
                  type="hidden"
                  name="access_key"
                  value={CONTACT_CONTENT.web3forms.accessKey}
                />
                <input
                  type="hidden"
                  name="from_name"
                  value="Venkat Nalla Portfolio"
                />
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] tracking-[0.16em] text-[#111111] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      className="mt-2 w-full border border-[#E8E8E8] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                    />
                    {fieldErrors.name ? (
                      <p className="mt-1.5 text-xs text-[#B91C1C]">
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] tracking-[0.16em] text-[#111111] uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@organization.com"
                      className="mt-2 w-full border border-[#E8E8E8] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                    />
                    {fieldErrors.email ? (
                      <p className="mt-1.5 text-xs text-[#B91C1C]">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] tracking-[0.16em] text-[#111111] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      setFieldErrors((prev) => ({
                        ...prev,
                        subject: undefined,
                      }));
                    }}
                    placeholder="Venture collaboration, institutional initiative, or inquiry"
                    className="mt-2 w-full border border-[#E8E8E8] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                  />
                  {fieldErrors.subject ? (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">
                      {fieldErrors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] tracking-[0.16em] text-[#111111] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      setFieldErrors((prev) => ({
                        ...prev,
                        message: undefined,
                      }));
                    }}
                    placeholder="Share context on what you are building or exploring..."
                    className="mt-2 w-full resize-y border border-[#E8E8E8] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                  />
                  {fieldErrors.message ? (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                {/* Submission Status States */}
                {submission.kind === "sent" ? (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-2.5 border border-[#111111] bg-white p-4 text-sm text-[#111111]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                    <p className="font-medium">{submission.message}</p>
                  </div>
                ) : null}

                {submission.kind === "error" ? (
                  <div
                    role="alert"
                    className="mt-6 border border-[#B91C1C]/40 bg-white p-4 text-xs leading-[1.6] text-[#B91C1C]"
                  >
                    <p>{submission.message}</p>
                    <a
                      href={mailtoFallbackHref}
                      className="mt-2 inline-flex items-center gap-1 font-medium text-[#111111] underline underline-offset-4"
                    >
                      <span>Open in email client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={submission.kind === "submitting"}
                    className="inline-flex items-center gap-2 bg-[#111111] px-7 py-3.5 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#262626] disabled:opacity-60"
                  >
                    {submission.kind === "submitting" ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
