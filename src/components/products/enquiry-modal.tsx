"use client";

import { CmsText, CmsOption } from "@/components/cms/content";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
  X,
} from "lucide-react";

import { useProductCatalog } from "@/components/products/catalog-provider";
import { DismissibleSheet } from "@/components/ui/dismissible-sheet";
import { useEnquirySubmission } from "@/hooks/use-enquiry-submission";
import type { EnquirySource } from "@/lib/enquiries-shared";

const subscribeToMount = () => () => {};
const clientMounted = () => true;
const serverMounted = () => false;

export function EnquiryModal({
  open,
  onClose,
  defaultProduct,
  source = "product",
}: {
  open: boolean;
  onClose: () => void;
  defaultProduct?: string;
  source?: EnquirySource;
}) {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    clientMounted,
    serverMounted,
  );
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <EnquiryDialog
          onClose={onClose}
          defaultProduct={defaultProduct}
          source={source}
        />
      )}
    </AnimatePresence>,
    document.body,
  );
}

function EnquiryDialog({
  onClose,
  defaultProduct,
  source,
}: {
  onClose: () => void;
  defaultProduct?: string;
  source: EnquirySource;
}) {
  const { products } = useProductCatalog();
  const { status, error, submit } = useEnquirySubmission();
  const dialogRef = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      dialogRef.current
        ?.querySelector<HTMLInputElement>('input[name="name"]')
        ?.focus({ preventScroll: true });
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submitting.current) onClose();
      if (e.key !== "Tab") return;
      const elements = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first) {
        e.preventDefault();
        return;
      }
      if (
        e.shiftKey &&
        (document.activeElement === first ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        e.preventDefault();
        last.focus();
      } else if (
        !e.shiftKey &&
        (document.activeElement === last ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    submitting.current = true;
    await submit({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      phone: String(form.get("phone") ?? ""),
      topic: "Request a Quote",
      product: String(form.get("product") ?? "Other"),
      message: String(form.get("requirement") ?? ""),
      source,
    });
    submitting.current = false;
  };

  function close() {
    if (!submitting.current) onClose();
  }
  return (
    <motion.div
      ref={dialogRef}
      className="fixed inset-0 z-[100] flex items-end justify-center md:items-center md:p-6"
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={close}
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
      />

      <DismissibleSheet onClose={close} labelledBy="enquiry-modal-title">
        <button
          type="button"
          onClick={close}
          disabled={status === "submitting"}
          aria-label="Close"
          className="absolute top-10 right-5 flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 md:top-5"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "submitted" ? (
          <div
            role="status"
            className="flex flex-col items-center py-10 text-center"
          >
            <div className="bg-primary/10 text-primary mb-5 flex h-14 w-14 items-center justify-center rounded-full">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <h3
              id="enquiry-modal-title"
              className="text-xl font-bold tracking-tight text-zinc-900"
            >
              <CmsText>Got it, thank you.</CmsText>
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
              <CmsText>
                Our engineering team will review your enquiry and get back to
                you within one working day.
              </CmsText>
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-primary shadow-primary/20 hover:bg-primary-hover mt-8 rounded-full px-6 py-3 text-sm font-bold text-white shadow-lg transition-all"
            >
              <CmsText>Close</CmsText>
            </button>
          </div>
        ) : (
          <>
            <h3
              id="enquiry-modal-title"
              className="pr-8 text-xl font-bold tracking-tight text-zinc-900 md:text-2xl"
            >
              <CmsText>Tell us what you need</CmsText>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              <CmsText>
                Our engineering team reviews every enquiry personally, usually a
                response within one working day.
              </CmsText>
            </p>

            <form
              onSubmit={handleSubmit}
              aria-label="Enquiry form"
              className="mt-7 flex flex-col gap-4"
            >
              <fieldset
                disabled={status === "submitting"}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Name" required>
                    <User className="h-4 w-4 text-zinc-400" />
                    <input
                      required
                      type="text"
                      name="name"
                      autoComplete="name"
                      maxLength={150}
                      placeholder="Your full name"
                      className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                    />
                  </Field>

                  <Field label="Company">
                    <Building2 className="h-4 w-4 text-zinc-400" />
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      maxLength={200}
                      placeholder="Company name"
                      className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                    />
                  </Field>

                  <Field label="Email" required>
                    <Mail className="h-4 w-4 text-zinc-400" />
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="you@company.com"
                      className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                    />
                  </Field>

                  <Field label="Phone">
                    <Phone className="h-4 w-4 text-zinc-400" />
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      maxLength={40}
                      placeholder="+91"
                      className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                    />
                  </Field>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <CmsText>I&apos;m interested in</CmsText>
                  </span>
                  <select
                    name="product"
                    key={defaultProduct ?? "unset"}
                    defaultValue={
                      defaultProduct ??
                      (source === "floating" ? "Other" : products[0]?.title) ??
                      "Other"
                    }
                    className="focus:border-primary w-full appearance-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition-colors focus:outline-none"
                  >
                    {defaultProduct &&
                      !products.some(
                        (product) => product.title === defaultProduct,
                      ) && (
                        <CmsOption value={defaultProduct}>
                          {defaultProduct}
                        </CmsOption>
                      )}
                    {products.map((product) => (
                      <CmsOption key={product.title} value={product.title}>
                        {product.title}
                      </CmsOption>
                    ))}
                    <CmsOption value="Dealer / JV Partnership">
                      Dealer / JV Partnership
                    </CmsOption>
                    <CmsOption value="Other">Other</CmsOption>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <CmsText>Tell us about your requirement</CmsText>
                  </span>
                  <textarea
                    required
                    maxLength={5000}
                    name="requirement"
                    rows={4}
                    placeholder="RH target, load, space size, timeline, whatever you've got."
                    className="focus:border-primary w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 transition-colors placeholder:text-zinc-400 focus:outline-none"
                  />
                </label>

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
                  className="bg-primary shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 mt-2 flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <CmsText>Sending...</CmsText>
                    </>
                  ) : (
                    "Submit Enquiry"
                  )}
                </button>
              </fieldset>
            </form>
          </>
        )}
      </DismissibleSheet>
    </motion.div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
        <CmsText>{label}</CmsText>
        {required && (
          <span className="text-primary">
            <CmsText> *</CmsText>
          </span>
        )}
      </span>
      <div className="focus-within:border-primary flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 transition-colors">
        {children}
      </div>
    </label>
  );
}
