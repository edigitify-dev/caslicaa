"use client";

import { CmsText, CmsOption, useContent } from "@/components/cms/content";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";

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
  const recipient = useContent(siteConfig.email);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      company && `Company: ${company}`,
      phone && `Phone: ${phone}`,
      "",
      message,
    ].filter(Boolean);

    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      `[${topic}] Enquiry from ${name || "website"}`,
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailto;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
          onChange={(e) => setTopic(e.target.value as (typeof TOPICS)[number])}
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
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your facility, RH target, or the problem you're seeing."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group bg-primary shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all sm:w-auto"
      >
        <CmsText>Send Message</CmsText>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </button>
      <p className="text-xs text-zinc-400">
        <CmsText>Opens your email client with this addressed to </CmsText>
        <CmsText>{siteConfig.email}</CmsText>
        <CmsText>.</CmsText>
      </p>
    </form>
  );
}
