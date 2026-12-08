"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY, setConsent } from "../../lib/gtag";

/**
 * Cookie consent banner. Accept and Reject carry equal weight (ICO guidance)
 * and share one style; Google Analytics cookies are only set after "Accept".
 * The choice is stored in localStorage and the banner can be reopened by
 * dispatching the "cookie-consent-open" event on window.
 */
const BUTTON =
  "flex-1 rounded-full border-2 border-[#D4AF37] bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D4AF37] hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(CONSENT_KEY);
    } catch {
      /* storage blocked: ask every visit */
    }
    if (stored !== "granted" && stored !== "denied") setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener("cookie-consent-open", reopen);
    return () => window.removeEventListener("cookie-consent-open", reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: "granted" | "denied") => {
    setConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-xl rounded-2xl border border-[#D4AF37]/40 bg-[#0B0B0B] p-5 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] md:inset-x-auto md:right-6 md:bottom-6"
    >
      <p className="text-sm leading-relaxed text-white/90">
        We use cookies to see which pages help people find us. They are only
        set if you accept. See our{" "}
        <Link
          href="/privacy-policy"
          className="text-[#D4AF37] underline underline-offset-2 hover:text-[#FFD700]"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("denied")} className={BUTTON}>
          Reject
        </button>
        <button type="button" onClick={() => choose("granted")} className={BUTTON}>
          Accept
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner so visitors can change their choice. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("cookie-consent-open"))}
      className={className}
    >
      Cookie settings
    </button>
  );
}
