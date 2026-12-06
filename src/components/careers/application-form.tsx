"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Paperclip } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

export function ApplicationForm({ jobSlug, jobTitle }: { jobSlug: string; jobTitle: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File | null) => {
    if (file && file.size > MAX_RESUME_SIZE) {
      setError("Resume must be under 5MB.");
      setResume(null);
      return;
    }
    setError(null);
    setResume(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resume) {
      setError("Please attach your resume/CV.");
      return;
    }

    setError(null);
    setStatus("submitting");

    try {
      const formData = new FormData();
      formData.append("jobSlug", jobSlug);
      formData.append("jobTitle", jobTitle);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("message", message);
      formData.append("resume", resume);

      const res = await fetch("/api/applications", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Submission failed");

      setStatus("success");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again, or email us directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-6 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-6 w-6" strokeWidth={2} />
        </div>
        <h3 className="text-base font-bold text-zinc-900">Application received</h3>
        <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
          {`Thanks for applying for ${jobTitle}. Our team will review it and reach out if there's a fit.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="app-name" className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
          Full Name
        </label>
        <input
          id="app-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="app-email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
          Email
        </label>
        <input
          id="app-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="app-phone" className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
          Phone
        </label>
        <input
          id="app-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="app-resume" className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
          Resume / CV
        </label>
        <label
          htmlFor="app-resume"
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-black/15 bg-white px-4 py-3 text-sm font-medium text-zinc-500 transition-colors hover:border-primary/40 hover:text-primary"
        >
          <Paperclip className="h-4 w-4 shrink-0" />
          <span className="truncate">{resume ? resume.name : "Upload PDF or Word document (max 5MB)"}</span>
        </label>
        <input
          id="app-resume"
          type="file"
          required
          accept=".pdf,.doc,.docx"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          className="sr-only"
        />
      </div>

      <div>
        <label htmlFor="app-message" className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
          Anything you&apos;d like to add? <span className="normal-case text-zinc-400">(optional)</span>
        </label>
        <textarea
          id="app-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="A short note, relevant experience, or a portfolio link."
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Submit Application
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </>
        )}
      </button>
    </form>
  );
}
