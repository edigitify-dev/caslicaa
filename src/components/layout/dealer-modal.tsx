"use client";

import { CmsText, CmsOption } from "@/components/cms/content";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, X } from "lucide-react";
import { DismissibleSheet } from "@/components/ui/dismissible-sheet";

type DealerModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function DealerModal({ isOpen, onClose }: DealerModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    interest: "Dealer / JV Partnership",
    requirement: "",
  });

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      interest: "Dealer / JV Partnership",
      requirement: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <DismissibleSheet
            onClose={onClose}
            labelledBy="dealer-modal-title"
            contentClassName="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-10 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 md:top-5"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <div>
                <div className="pr-8">
                  <h3
                    id="dealer-modal-title"
                    className="text-2xl font-bold tracking-tight text-zinc-900"
                  >
                    <CmsText>Let&apos;s talk partnership</CmsText>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600 sm:text-sm">
                    <CmsText>
                      Tell us about your market and experience — our leadership
                      team reviews every partnership enquiry personally.
                    </CmsText>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {/* Name */}
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-700">
                      <CmsText>Name </CmsText>
                      <span className="text-red-500">
                        <CmsText>*</CmsText>
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="focus:border-primary focus:ring-primary w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-900 placeholder-zinc-400 focus:bg-white focus:ring-1 focus:outline-none"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-700">
                      <CmsText>Company </CmsText>
                      <span className="text-red-500">
                        <CmsText>*</CmsText>
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Company / Organization name"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="focus:border-primary focus:ring-primary w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-900 placeholder-zinc-400 focus:bg-white focus:ring-1 focus:outline-none"
                    />
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-700">
                        <CmsText>Email </CmsText>
                        <span className="text-red-500">
                          <CmsText>*</CmsText>
                        </span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="focus:border-primary focus:ring-primary w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-900 placeholder-zinc-400 focus:bg-white focus:ring-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-700">
                        <CmsText>Phone </CmsText>
                        <span className="text-red-500">
                          <CmsText>*</CmsText>
                        </span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="focus:border-primary focus:ring-primary w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-900 placeholder-zinc-400 focus:bg-white focus:ring-1 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Interest Option */}
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-700">
                      <CmsText>I&apos;m interested in </CmsText>
                      <span className="text-red-500">
                        <CmsText>*</CmsText>
                      </span>
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="focus:border-primary focus:ring-primary w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-bold text-zinc-900 focus:bg-white focus:ring-1 focus:outline-none"
                    >
                      <CmsOption value="Desiccant Dehumidifiers">
                        Desiccant Dehumidifiers
                      </CmsOption>
                      <CmsOption value="Refrigerant Dehumidifiers">
                        Refrigerant Dehumidifiers
                      </CmsOption>
                      <CmsOption value="Humidifiers">Humidifiers</CmsOption>
                      <CmsOption value="AHUs">AHUs</CmsOption>
                      <CmsOption value="FBD-AirMax">FBD-AirMax</CmsOption>
                      <CmsOption value="Dealer / JV Partnership">
                        Dealer / JV Partnership
                      </CmsOption>
                      <CmsOption value="Other">Other</CmsOption>
                    </select>
                  </div>

                  {/* Tell us about your requirement */}
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-700">
                      <CmsText>Tell us about your requirement</CmsText>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share details about your region, market focus, or specific opportunity..."
                      value={formData.requirement}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requirement: e.target.value,
                        })
                      }
                      className="focus:border-primary focus:ring-primary w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-900 placeholder-zinc-400 focus:bg-white focus:ring-1 focus:outline-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="group bg-primary hover:bg-primary-hover inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold text-white shadow-md transition-all active:scale-[0.99]"
                  >
                    <span>
                      <CmsText>Submit Partnership Enquiry</CmsText>
                    </span>
                    <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              </div>
            ) : (
              /* Success Confirmation */
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3
                  id="dealer-modal-title"
                  className="text-xl font-extrabold text-zinc-900"
                >
                  <CmsText>Partnership Enquiry Received</CmsText>
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed font-medium text-zinc-600 sm:text-sm">
                  <CmsText>
                    Thank you for reaching out. Our leadership team has received
                    your details and will get back to you shortly.
                  </CmsText>
                </p>
                <button
                  onClick={handleReset}
                  className="bg-primary hover:bg-primary-hover mt-6 rounded-xl px-6 py-2.5 text-xs font-bold text-white transition-all"
                >
                  <CmsText>Done</CmsText>
                </button>
              </div>
            )}
          </DismissibleSheet>
        </div>
      )}
    </AnimatePresence>
  );
}
