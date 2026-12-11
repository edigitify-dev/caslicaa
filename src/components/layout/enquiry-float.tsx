"use client";

import { useCallback, useState } from "react";
import { MessageSquareText } from "lucide-react";
import { CmsText } from "@/components/cms/content";
import { EnquiryModal } from "@/components/products/enquiry-modal";

export function EnquiryFloat() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button
        type="button"
        aria-label="Open enquiry form"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="bg-primary hover:bg-primary-hover focus-visible:outline-primary fixed right-5 bottom-[5.5rem] z-[90] inline-flex h-14 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-white shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <MessageSquareText aria-hidden="true" className="size-5" />
        
      </button>
      <EnquiryModal open={open} onClose={close} source="floating" />
    </>
  );
}
