"use client";
import React, { useEffect, useRef } from "react";
import { onOpenCookieSettings, saveConsent } from "@/lib/consent";

// Server-rendered with the page and shown/hidden by CSS (html[data-consent="unset"]), so it
// appears at first paint without waiting for hydration or any third-party script.
// Accept and Decline share the same style: refusing must be as easy as accepting (GDPR/CNIL).
export default function CookieBanner({ activeCopy, onPrivacyClick }) {
  const copy = activeCopy.cookieBanner;
  const ref = useRef(null);

  useEffect(() => onOpenCookieSettings(() => ref.current?.focus()), []);

  return (
    <div
      ref={ref}
      className="cookie-banner"
      role="region"
      aria-label={copy.label}
      tabIndex={-1}
    >
      <p className="cookie-banner__text">
        {copy.message}{" "}
        <button type="button" className="cookie-banner__link focus-ring" onClick={onPrivacyClick}>
          {copy.learnMore}
        </button>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn-secondary cookie-banner__btn focus-ring" onClick={() => saveConsent(false)}>
          {copy.decline}
        </button>
        <button type="button" className="btn btn-secondary cookie-banner__btn focus-ring" onClick={() => saveConsent(true)}>
          {copy.accept}
        </button>
      </div>
    </div>
  );
}
