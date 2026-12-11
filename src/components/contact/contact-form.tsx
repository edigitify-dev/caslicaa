"use client";

import { CmsText, CmsOption } from "@/components/cms/content";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { useEnquirySubmission } from "@/hooks/use-enquiry-submission";

const TOPICS = [
  "Request a Quote",
  "Technical / Engineering Question",
  "Existing Order Support",
  "Careers",
  "General Enquiry",
] as const;

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function ContactForm() {
  const { status, error, submit, reset } = useEnquirySubmission();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit({
      name,
      email,
      company,
      phone,
      topic,
      message,
      product: "",
      source: "contact",
    });
  };

  if (status === "submitted")
    return (
      <div
        role="status"
        className="border-primary/20 bg-primary/5 rounded-2xl border p-6"
      >
        <CheckCircle2 className="text-primary mb-3 h-8 w-8" />
        <h3 className="text-xl font-semibold text-zinc-900">
          <CmsText>Enquiry received</CmsText>
        </h3>
        <p className="mt-2 text-sm text-zinc-600">
          <CmsText>
            Thank you. Our team will review your enquiry and get back to you.
          </CmsText>
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setCompany("");
            setPhone("");
            setMessage("");
            setTopic(TOPICS[0]);
            reset();
          }}
          className="text-primary mt-4 text-sm font-semibold underline"
        >
          <CmsText>Send another enquiry</CmsText>
        </button>
      </div>
    );

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Contact enquiry"
      className="space-y-5"
    >
      <fieldset disabled={status === "submitting"} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-xs font-bold tracking-wider text-zinc-500 uppercase"
            >
              <CmsText>Full Name</CmsText>
            </label>
            <input
              id="name"
              type="text"
              required
              maxLength={150}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-bold tracking-wider text-zinc-500 uppercase"
            >
              <CmsText>Email</CmsText>
            </label>
            <input
              id="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="company"
              className="mb-2 block text-xs font-bold tracking-wider text-zinc-500 uppercase"
            >
              <CmsText>Company </CmsText>
              <span className="text-zinc-400 normal-case">
                <CmsText>(optional)</CmsText>
              </span>
            </label>
            <input
              id="company"
              type="text"
              maxLength={200}
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-xs font-bold tracking-wider text-zinc-500 uppercase"
            >
              <CmsText>Phone </CmsText>
              <span className="text-zinc-400 normal-case">
                <CmsText>(optional)</CmsText>
              </span>
            </label>
            <input
              id="phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="topic"
            className="mb-2 block text-xs font-bold tracking-wider text-zinc-500 uppercase"
          >
            <CmsText>What&apos;s this about?</CmsText>
          </label>
          <select
            id="topic"
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value as (typeof TOPICS)[number])
            }
            className={`${inputClass} appearance-none`}
          >
            {TOPICS.map((t) => (
              <CmsOption key={t} value={t}>
                {t}
              </CmsOption>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-bold tracking-wider text-zinc-500 uppercase"
          >
            <CmsText>Message</CmsText>
          </label>
          <textarea
            id="message"
            required
            maxLength={5000}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your facility, RH target, or the problem you're seeing."
            className={`${inputClass} resize-none`}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group bg-primary shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <CmsText>Sending...</CmsText>
            </>
          ) : (
            <>
              <CmsText>Send Message</CmsText>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </>
          )}
        </button>
      </fieldset>
    </form>
  );
}
