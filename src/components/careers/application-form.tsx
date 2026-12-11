"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";

const inputClass =
  "min-h-12 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-zinc-50";
const labelClass = "mb-2 block text-sm font-medium text-zinc-800";
const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const SEND_ERROR =
  "We could not send your application. Please try again or email hr@casilica.com.";

export function ApplicationForm({
  jobSlug,
  jobTitle,
}: {
  jobSlug: string;
  jobTitle: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const successPanel = useRef<HTMLDivElement>(null);
  const submitLock = useRef(false);
  const reference = useRef<string | null>(null);
  const submitting = status === "submitting";

  useEffect(() => {
    if (status === "success") successPanel.current?.focus();
  }, [status]);

  function handleFile(file: File | null) {
    if (submitLock.current) return;
    let problem: string | null = null;
    if (file && !/\.(pdf|doc|docx)$/i.test(file.name))
      problem = "Please choose a PDF or Word document (.doc or .docx).";
    else if (file && file.size === 0)
      problem = "This file is empty. Please choose your resume/CV.";
    else if (file && file.size > MAX_RESUME_SIZE)
      problem = "Your file is too large. Please choose a resume under 5MB.";
    setFileError(problem);
    setError(null);
    setResume(problem ? null : file);
    if (fileInput.current && (problem || !file)) fileInput.current.value = "";
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current) return;
    if (!resume) {
      setFileError("Please attach your resume/CV before submitting.");
      fileInput.current?.focus();
      return;
    }
    setError(null);
    submitLock.current = true;
    setStatus("submitting");
    try {
      reference.current ??= crypto.randomUUID();
      const formData = new FormData();
      formData.append("id", reference.current);
      formData.append("jobSlug", jobSlug);
      formData.append("jobTitle", jobTitle);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("message", message);
      formData.append("resume", resume);
      const response = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.ok !== true) {
        setError(typeof data?.error === "string" ? data.error : SEND_ERROR);
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError(SEND_ERROR);
    } finally {
      submitLock.current = false;
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successPanel}
        tabIndex={-1}
        role="status"
        className="border-primary/20 bg-primary/5 rounded-2xl border px-6 py-9 text-center outline-none"
      >
        <CheckCircle2
          aria-hidden="true"
          className="text-primary mx-auto h-11 w-11"
          strokeWidth={1.5}
        />
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-950">
          Application received
        </h3>
        <p className="mt-3 text-sm leading-7 text-zinc-600">
          {`Thank you, ${name.trim()}. Your application for ${jobTitle} and your CV have been received for our HR team to review.`}
        </p>
        <p className="mt-3 text-sm leading-7 text-zinc-600">
          {`We’ll get in touch at ${email.trim()} if your experience fits the role.`}
        </p>
        <Link
          href="/careers#open-positions"
          className="text-primary focus-visible:outline-primary mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Explore other openings
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={submitting}>
      <fieldset disabled={submitting} className="min-w-0 space-y-6">
        <legend className="sr-only">{`Application for ${jobTitle}`}</legend>
        <p className="text-xs text-zinc-500">
          All fields are required unless marked optional.
        </p>
        <div>
          <label htmlFor="app-name" className={labelClass}>
            Full name
          </label>
          <input
            id="app-name"
            name="name"
            autoComplete="name"
            required
            maxLength={150}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <label htmlFor="app-email" className={labelClass}>
              Email address
            </label>
            <input
              id="app-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="app-phone" className={labelClass}>
              Phone number
            </label>
            <input
              id="app-phone"
              name="phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="app-resume" className={labelClass}>
            Resume / CV
          </label>
          <div
            onDragOver={(event) => {
              event.preventDefault();
              if (!submitting) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              handleFile(event.dataTransfer.files[0] ?? null);
            }}
            className={`focus-within:outline-primary relative rounded-xl border border-dashed p-6 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 ${fileError ? "border-red-400 bg-red-50/50" : dragging ? "border-primary bg-primary/10" : "border-primary/35 bg-primary/[0.03] hover:bg-primary/[0.06]"}`}
          >
            <Upload
              aria-hidden="true"
              className="text-primary mx-auto h-6 w-6"
              strokeWidth={1.5}
            />
            <p className="mt-3 text-sm font-semibold text-zinc-800">
              {resume
                ? "Choose a different file"
                : "Choose a file or drag it here"}
            </p>
            <p
              id="resume-help"
              className="mt-1.5 text-xs leading-5 text-zinc-500"
            >
              PDF, DOC or DOCX · Maximum 5MB
            </p>
            <input
              ref={fileInput}
              id="app-resume"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              aria-required="true"
              aria-invalid={Boolean(fileError)}
              aria-describedby={`resume-help${fileError ? " resume-error" : ""}`}
              onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-wait"
            />
          </div>
          {resume && (
            <div
              className="mt-3 flex items-center gap-3 rounded-xl border border-zinc-200 bg-white py-2 pr-1 pl-3"
              role="status"
            >
              <FileText
                aria-hidden="true"
                className="text-primary h-5 w-5 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p
                  translate="no"
                  className="truncate text-sm font-medium text-zinc-800"
                >
                  {resume.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  {`${Math.max(1, Math.ceil(resume.size / 1024))} KB · Ready to send`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleFile(null)}
                aria-label="Remove resume"
                className="focus-visible:outline-primary inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          )}
          {fileError && (
            <p
              id="resume-error"
              role="alert"
              className="mt-2 text-sm leading-6 text-red-700"
            >
              {fileError}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="app-message" className={labelClass}>
            A little about you{" "}
            <span className="font-normal text-zinc-500">(optional)</span>
          </label>
          <textarea
            id="app-message"
            name="message"
            rows={3}
            maxLength={5000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Relevant experience, what interests you, or a portfolio link…"
            className={`${inputClass} resize-y`}
          />
        </div>
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
          >
            {error}
          </div>
        )}
        <div>
          <button
            type="submit"
            disabled={submitting}
            className="bg-primary hover:bg-primary-hover focus-visible:outline-primary inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                Sending application…
              </>
            ) : (
              <>
                Send application
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs leading-5 text-zinc-500">
            Your details and CV are shared with Casilica’s HR team to review
            your application.
          </p>
        </div>
      </fieldset>
      <p className="sr-only" role="status">
        {submitting ? "Sending your application. Please wait." : ""}
      </p>
      <p className="mt-6 border-t border-zinc-200 pt-5 text-center text-xs leading-6 text-zinc-500">
        Need help applying?{" "}
        <a
          href="mailto:hr@casilica.com"
          className="text-primary focus-visible:outline-primary inline-block rounded-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          hr@casilica.com
        </a>
      </p>
    </form>
  );
}
