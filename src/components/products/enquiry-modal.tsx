"use client";

import { CmsText } from "@/components/cms/content";
import { useEffect, useState, useSyncExternalStore } from "react";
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

const subscribeToMount = () => () => {};
const clientMounted = () => true;
const serverMounted = () => false;

export function EnquiryModal({
  open,
  onClose,
  defaultProduct,
}: {
  open: boolean;
  onClose: () => void;
  defaultProduct?: string;
}) {
  const { products } = useProductCatalog();
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">(
    "idle",
  );
  const mounted = useSyncExternalStore(
    subscribeToMount,
    clientMounted,
    serverMounted,
  );
  const [previousOpen, setPreviousOpen] = useState(open);
  if (previousOpen !== open) {
    setPreviousOpen(open);
    if (open) setStatus("idle");
  }

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    // No backend is wired up yet — this simulates a submit so the flow is demoable end to end.
    window.setTimeout(() => setStatus("submitted"), 600);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-black/5 bg-white p-7 shadow-2xl md:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              <X className="h-5 w-5" />
            </button>

            {status === "submitted" ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="bg-primary/10 text-primary mb-5 flex h-14 w-14 items-center justify-center rounded-full">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-900">
                  <CmsText>Got it, thank you.</CmsText>
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
                  <CmsText>
                    Our engineering team will review your enquiry and get back
                    to you within one working day.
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
                    Our engineering team reviews every enquiry personally,
                    usually a response within one working day.
                  </CmsText>
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-7 flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Name" required>
                      <User className="h-4 w-4 text-zinc-400" />
                      <input
                        required
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                      />
                    </Field>

                    <Field label="Company">
                      <Building2 className="h-4 w-4 text-zinc-400" />
                      <input
                        type="text"
                        name="company"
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
                        placeholder="you@company.com"
                        className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                      />
                    </Field>

                    <Field label="Phone">
                      <Phone className="h-4 w-4 text-zinc-400" />
                      <input
                        type="tel"
                        name="phone"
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
                        defaultProduct ?? products[0]?.title ?? "Other"
                      }
                      className="focus:border-primary w-full appearance-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition-colors focus:outline-none"
                    >
                      {defaultProduct &&
                        !products.some(
                          (product) => product.title === defaultProduct,
                        ) && (
                          <option value={defaultProduct}>
                            <CmsText>{defaultProduct}</CmsText>
                          </option>
                        )}
                      {products.map((product) => (
                        <option key={product.title} value={product.title}>
                          <CmsText>{product.title}</CmsText>
                        </option>
                      ))}
                      <option value="Dealer / JV Partnership">
                        <CmsText>Dealer / JV Partnership</CmsText>
                      </option>
                      <option value="Other">
                        <CmsText>Other</CmsText>
                      </option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
                      <CmsText>Tell us about your requirement</CmsText>
                    </span>
                    <textarea
                      name="requirement"
                      rows={4}
                      placeholder="RH target, load, space size, timeline, whatever you've got."
                      className="focus:border-primary w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 transition-colors placeholder:text-zinc-400 focus:outline-none"
                    />
                  </label>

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
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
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
