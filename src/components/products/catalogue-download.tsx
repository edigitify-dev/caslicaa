"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Download, Loader2, X } from "lucide-react";

type CatalogueOption = {
  id: string;
  label: string;
  specifications: string;
};

export function CatalogueDownload({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="focus-visible:outline-primary inline-flex min-h-14 items-center justify-center gap-4 rounded-full border border-zinc-200/70 bg-zinc-50 px-9 text-sm font-semibold text-[#0a4636] transition-colors hover:border-[#0a4636] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Download aria-hidden="true" className="size-4" />
        Download product catalogue
      </button>
      {open && (
        <CatalogueDialog
          slug={slug}
          title={title}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function CatalogueDialog({
  slug,
  title,
  onClose,
}: {
  slug: string;
  title: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<
    "checking" | "unavailable" | "details" | "code" | "ready" | "done"
  >("checking");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [sendCount, setSendCount] = useState(0);
  const [catalogues, setCatalogues] = useState<CatalogueOption[]>([]);
  const [selectedCatalogueId, setSelectedCatalogueId] = useState("");
  const [catalogueMenuOpen, setCatalogueMenuOpen] = useState(false);
  const lock = useRef(false);
  const cataloguePicker = useRef<HTMLDivElement>(null);
  const endpoint = `/api/catalogues/${encodeURIComponent(slug)}`;

  useEffect(() => {
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    const controller = new AbortController();
    void fetch(endpoint, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        if (!controller.signal.aborted) {
          const options = Array.isArray(result.catalogues)
            ? (result.catalogues as CatalogueOption[])
            : [];
          setCatalogues(options);
          setSelectedCatalogueId(options[0]?.id ?? "");
          setStep(options.length ? "details" : "unavailable");
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load catalogue.",
          );
          setStep("unavailable");
        }
      });
    return () => {
      controller.abort();
      element.close();
      document.body.style.overflow = overflow;
    };
  }, [endpoint]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (!catalogueMenuOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!cataloguePicker.current?.contains(event.target as Node))
        setCatalogueMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCatalogueMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [catalogueMenuOpen]);

  async function submit(
    action: "request" | "verify" | "resend" | "download",
    details: Record<string, unknown> = {},
  ) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    async function post(body: Record<string, unknown>) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Please try again.");
      }
      return response;
    }
    async function download(downloadToken: string) {
      const response = await post({ action: "download", token: downloadToken });
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download =
        response.headers
          .get("content-disposition")
          ?.match(/filename="([^"]+)"/)?.[1] || `${slug}-catalogue.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStep("done");
    }
    try {
      if (action === "request") {
        const result = await (await post({ ...details, action })).json();
        setToken(result.token);
        setEmail(result.email);
        setCode("");
        setSendCount(1);
        setCooldown(result.resendAfter);
        setStep("code");
      } else if (action === "resend") {
        setCooldown(60);
        const result = await (await post({ action, token })).json();
        setSendCount((count) => count + 1);
        setCooldown(result.resendAfter);
        setCode("");
      } else if (action === "verify") {
        await post({ action, token, code });
        setStep("ready");
        await download(token);
      } else {
        await download(token);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  const input =
    "min-h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";
  const button =
    "bg-primary hover:bg-primary-hover inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white disabled:opacity-50";
  const selectedCatalogue = catalogues.find(
    (item) => item.id === selectedCatalogueId,
  );
  return (
    <dialog
      ref={dialog}
      aria-labelledby="catalogue-title"
      onCancel={(event) => {
        if (catalogueMenuOpen) {
          event.preventDefault();
          setCatalogueMenuOpen(false);
          return;
        }
        onClose();
      }}
      onClose={(event) => {
        // Strict Mode reopens the dialog after effect cleanup. A queued close
        // event from that cleanup must not dismiss the newly opened modal.
        if (!event.currentTarget.open) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl bg-white p-6 text-zinc-900 shadow-2xl backdrop:bg-zinc-950/60 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close catalogue request"
        className="absolute top-4 right-4 rounded-full p-2 text-zinc-500 hover:bg-zinc-100"
      >
        <X className="size-5" />
      </button>
      <Download aria-hidden="true" className="text-primary mb-4 size-8" />
      <h2 id="catalogue-title" className="pr-7 text-2xl font-semibold">
        Download product catalogue
      </h2>
      <p className="mt-2 text-sm text-zinc-500">{title}</p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {step === "checking" && (
        <p role="status" className="mt-6 text-sm text-zinc-600">
          Checking catalogue availability…
        </p>
      )}
      {step === "unavailable" && (
        <p className="mt-6 text-sm text-zinc-600">
          This catalogue is currently unavailable. Please contact our team for
          product information.
        </p>
      )}
      {step === "details" && (
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void submit("request", {
              name: form.get("name"),
              company: form.get("company"),
              email: form.get("email"),
              phone: form.get("phone"),
              consent: form.get("consent") === "on",
              whatsappConsent: form.get("consent") === "on",
              catalogueId: form.get("catalogueId"),
            });
          }}
        >
          <p className="text-sm leading-6 text-zinc-600">
            Enter your contact details. We’ll email you a verification code to
            unlock the selected catalogue.
          </p>
          {catalogues.length > 1 ? (
            <div ref={cataloguePicker} className="relative z-20">
              <span className="mb-1.5 block text-sm font-medium text-zinc-800">
                Catalogue option
              </span>
              <input
                type="hidden"
                name="catalogueId"
                value={selectedCatalogueId}
              />
              <button
                type="button"
                disabled={busy}
                aria-haspopup="listbox"
                aria-expanded={catalogueMenuOpen}
                aria-controls="catalogue-options"
                onClick={() => setCatalogueMenuOpen((open) => !open)}
                className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-left text-sm shadow-sm transition hover:border-zinc-300 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
              >
                <span className="min-w-0 truncate font-semibold text-zinc-800">
                  {selectedCatalogue?.label || "Choose a catalogue"}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-4 shrink-0 text-zinc-400 transition-transform ${catalogueMenuOpen ? "rotate-180" : ""}`}
                />
              </button>
              {catalogueMenuOpen && (
                <div
                  id="catalogue-options"
                  role="listbox"
                  aria-label="Available product catalogues"
                  className="absolute top-full right-0 left-0 z-30 mt-2 max-h-60 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-1.5 shadow-[0_18px_45px_-20px_rgba(15,23,42,0.35)] ring-1 ring-black/5"
                >
                  {catalogues.map((catalogue) => {
                    const selected = catalogue.id === selectedCatalogueId;
                    return (
                      <button
                        key={catalogue.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setSelectedCatalogueId(catalogue.id);
                          setCatalogueMenuOpen(false);
                        }}
                        className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${selected ? "bg-primary/[0.06]" : "hover:bg-zinc-50"}`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-zinc-800">
                            {catalogue.label}
                          </span>
                          {catalogue.specifications && (
                            <span className="mt-0.5 block text-xs leading-5 text-zinc-500">
                              {catalogue.specifications}
                            </span>
                          )}
                        </span>
                        {selected && (
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <input
              type="hidden"
              name="catalogueId"
              value={catalogues[0]?.id ?? ""}
            />
          )}
          {selectedCatalogue &&
            (catalogues.length === 1 || selectedCatalogue.specifications) && (
              <div className="-mt-2 rounded-xl bg-zinc-50 px-3 py-2.5">
                <p className="text-xs font-semibold text-zinc-700">
                  {catalogues.length === 1
                    ? selectedCatalogue.label
                    : "Specifications"}
                </p>
                {selectedCatalogue.specifications && (
                  <p className="mt-0.5 text-xs leading-5 text-zinc-600">
                    {selectedCatalogue.specifications}
                  </p>
                )}
              </div>
          )}
          <fieldset disabled={busy} className="space-y-4">
            <label className="block text-sm font-medium">
              Full name
              <input
                autoComplete="name"
                name="name"
                required
                maxLength={150}
                className={`${input} mt-1.5`}
              />
            </label>
            <label className="block text-sm font-medium">
              Company
              <input
                autoComplete="organization"
                name="company"
                required
                maxLength={200}
                className={`${input} mt-1.5`}
              />
            </label>
            <label className="block text-sm font-medium">
              Email
              <input
                autoComplete="email"
                name="email"
                type="email"
                required
                maxLength={254}
                className={`${input} mt-1.5`}
              />
            </label>
            <label className="block text-sm font-medium">
              WhatsApp number
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                placeholder="+91 9876543210"
                required
                maxLength={20}
                title="Include your country code, or enter your 10-digit Indian mobile number."
                className={`${input} mt-1.5`}
              />
            </label>
            <label className="flex items-start gap-2.5 text-xs leading-5 text-zinc-600">
              <input name="consent" type="checkbox" required className="mt-1" />
              Send me this catalogue by email and WhatsApp. I agree Casilica may
              use these details to process and follow up on my request.
            </label>
            <button className={button} disabled={busy}>
              {busy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              {busy ? "Sending verification email…" : "Send verification code"}
            </button>
          </fieldset>
        </form>
      )}
      {step === "code" && (
        <form
          className="mt-6 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            void submit("verify");
          }}
        >
          <p role="status" className="text-sm leading-6 text-zinc-600">
            Enter the 6-digit code sent to{" "}
            <strong className="font-medium break-all">{email}</strong>. Check
            your inbox and spam folder. The code expires in 10 minutes.
          </p>
          <label className="block text-sm font-medium">
            Email verification code
            <input
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              required
              minLength={6}
              maxLength={6}
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, ""))
              }
              disabled={busy}
              className={`${input} mt-1.5 text-center text-lg tracking-[0.4em]`}
            />
          </label>
          <button className={button} disabled={busy}>
            {busy && (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            )}
            {busy ? "Verifying…" : "Verify email & download"}
          </button>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <button
              type="button"
              disabled={busy || cooldown > 0 || sendCount >= 3}
              onClick={() => void submit("resend")}
              className="text-primary disabled:text-zinc-400"
            >
              {sendCount >= 3
                ? "Resend limit reached"
                : cooldown > 0
                  ? `Resend in ${cooldown}s`
                  : "Resend code"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setStep("details");
                setToken("");
                setCode("");
                setError("");
              }}
              className="text-zinc-500 underline"
            >
              Change details / start again
            </button>
          </div>
        </form>
      )}
      {step === "ready" && (
        <div className="mt-6 space-y-5">
          <p role="status" className="text-sm leading-6 text-zinc-600">
            Your email is verified. Your catalogue download is ready for five
            minutes.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => void submit("download")}
            className={button}
          >
            {busy ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Download className="size-4" />
            )}
            {busy ? "Preparing download…" : "Retry download"}
          </button>
          {error && (
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setStep("details");
                setToken("");
                setError("");
              }}
              className="text-sm text-zinc-600 underline"
            >
              Start a new request
            </button>
          )}
        </div>
      )}
      {step === "done" && (
        <p role="status" className="mt-6 text-sm leading-6 text-zinc-600">
          Your catalogue download has started. Thank you for your interest in{" "}
          {title}.
        </p>
      )}
    </dialog>
  );
}
