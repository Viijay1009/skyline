import { Phone } from "lucide-react";
import { site } from "@/lib/data/site";

/** Persistent 24/7 call button for phones, where the header call icon may be scrolled away. */
export function FloatingCall() {
  return (
    <a
      href={site.phone.main.href}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-teal-700 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(8,127,131,0.8)] transition hover:bg-teal-800 md:hidden"
      aria-label={`Call Skyline Healthcare 24/7 on ${site.phone.main.display}`}
    >
      <Phone className="size-4" aria-hidden />
      Call 24/7
    </a>
  );
}
