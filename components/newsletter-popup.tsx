"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { emailOctopusSignupUrl } from "@/components/newsletter-form";

const dismissalKey = "aurora:newsletter-popup-dismissed";
const dayInMilliseconds = 24 * 60 * 60 * 1000;

function rememberDismissal(days: number) {
  try {
    window.localStorage.setItem(
      dismissalKey,
      String(Date.now() + days * dayInMilliseconds),
    );
  } catch {
    // The popup still works when storage is blocked.
  }
}

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const suppressionDays = useRef(7);

  useEffect(() => {
    if (window.location.pathname.startsWith("/privacy")) {
      return;
    }

    try {
      const hiddenUntil = Number(window.localStorage.getItem(dismissalKey) ?? 0);
      if (hiddenUntil > Date.now()) return;
    } catch {
      // Continue without persistence when storage is unavailable.
    }

    const timer = window.setTimeout(() => setOpen(true), 8000);
    return () => window.clearTimeout(timer);
  }, []);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) rememberDismissal(suppressionDays.current);
  }

  function handleJoin() {
    suppressionDays.current = 30;
    setOpen(false);
    rememberDismissal(30);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="newsletter-popup" aria-describedby="aurora-newsletter-description">
        <div className="newsletter-popup-mark" aria-hidden="true">
          <Mail size={20} strokeWidth={1.5} />
        </div>
        <DialogHeader className="newsletter-popup-header">
          <p className="eyebrow">The Aurora Edit</p>
          <DialogTitle>Jewelry guidance worth opening.</DialogTitle>
          <DialogDescription id="aurora-newsletter-description">
            Get one considered guide, one useful styling idea and one material note—without the daily noise.
          </DialogDescription>
        </DialogHeader>

        <div className="newsletter-popup-benefits" aria-label="Newsletter benefits">
          <span>Practical styling</span>
          <span>Thoughtful gifting</span>
          <span>Material know-how</span>
        </div>

        <a
          className="newsletter-popup-join"
          href={emailOctopusSignupUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleJoin}
        >
          Join free <ArrowRight size={17} />
        </a>
        <DialogClose asChild>
          <button className="newsletter-popup-skip" type="button">
            Not now, continue reading
          </button>
        </DialogClose>
        <small>Your email is entered and managed securely on EmailOctopus. Unsubscribe anytime.</small>
      </DialogContent>
    </Dialog>
  );
}
