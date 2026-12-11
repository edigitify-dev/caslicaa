"use client";

import { useRef, useState } from "react";
import type { EnquiryInput } from "@/lib/enquiries-shared";

export function useEnquirySubmission() {
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">(
    "idle",
  );
  const [error, setError] = useState("");
  const lock = useRef(false);
  const reference = useRef<string | null>(null);

  async function submit(details: Omit<EnquiryInput, "id" | "pagePath">) {
    if (lock.current) return false;
    lock.current = true;
    setStatus("submitting");
    setError("");
    try {
      reference.current ??= crypto.randomUUID();
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...details,
          id: reference.current,
          pagePath: window.location.pathname,
        }),
      });
      const data = await response.json();
      if (!response.ok || data.ok !== true)
        throw new Error(
          data.error || "We could not save your enquiry. Please try again.",
        );
      setStatus("submitted");
      return true;
    } catch (error) {
      setStatus("idle");
      setError(
        error instanceof Error
          ? error.message
          : "We could not save your enquiry. Please try again.",
      );
      return false;
    } finally {
      lock.current = false;
    }
  }

  function reset() {
    if (lock.current) return;
    setStatus("idle");
    setError("");
    reference.current = null;
  }

  return { status, error, submit, reset };
}
