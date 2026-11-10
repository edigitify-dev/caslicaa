"use client";

import { useContent } from "@/components/cms/content";
import { whatsappPhoneContentKey } from "@/lib/cms-shared";

export function WhatsAppFloat() {
  const phone = useContent("", "text", whatsappPhoneContentKey());
  const digits = phone.replace(/\D/g, "");

  if (digits.length < 8 || digits.length > 15) return null;

  return (
    <a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[90] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1fbd5b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="size-8 fill-current"
      >
        <path d="M16.04 3C8.88 3 3.06 8.78 3.06 15.9c0 2.28.6 4.5 1.75 6.46L3 29l6.85-1.78a13.1 13.1 0 0 0 6.18 1.57h.01c7.16 0 12.98-5.78 12.98-12.89 0-3.45-1.35-6.69-3.8-9.12A12.9 12.9 0 0 0 16.04 3Zm0 23.6h-.01a10.9 10.9 0 0 1-5.55-1.51l-.4-.24-4.07 1.06 1.08-3.94-.26-.41a10.7 10.7 0 0 1-1.66-5.66c0-5.98 4.89-10.84 10.9-10.84 2.9 0 5.64 1.13 7.69 3.17a10.73 10.73 0 0 1 3.19 7.67c0 5.98-4.89 10.84-10.9 10.84Zm5.98-8.12c-.33-.16-1.94-.95-2.24-1.06-.3-.11-.52-.16-.74.16-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.71.08-.33-.16-1.39-.51-2.64-1.63-.98-.87-1.64-1.94-1.83-2.27-.19-.32-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.32.33-.54.11-.22.06-.41-.03-.57-.08-.16-.74-1.77-1.01-2.43-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.49 5.57 4.89.78.33 1.38.53 1.85.68.78.25 1.49.21 2.05.13.63-.09 1.94-.79 2.21-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.63-.38Z" />
      </svg>
    </a>
  );
}
