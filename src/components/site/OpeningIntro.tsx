import { useCallback, useEffect, useRef, useState } from "react";
import logo from "@/assets/nyumba-logo-light.png.asset.json";
import { Button } from "@/components/ui/button";
import { shouldPlayOpeningIntro } from "./opening-intro-logic";

const INTRO_SESSION_KEY = "nc-opening-intro-seen";

export function OpeningIntro({ heroImage }: { heroImage: string }) {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const alreadyPlayed = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!shouldPlayOpeningIntro(alreadyPlayed, reducedMotion)) return;

    window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    setVisible(true);
  }, []);

  const closeIntro = useCallback(() => {
    if (closingRef.current) return;

    closingRef.current = true;
    setClosing(true);
    closeTimerRef.current = window.setTimeout(() => setVisible(false), 720);
  }, []);

  useEffect(() => {
    if (!visible) return;

    closingRef.current = false;
    const autoCloseTimer = window.setTimeout(closeIntro, 3400);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeIntro();
      } else if (event.key === "Tab") {
        event.preventDefault();
        skipButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(autoCloseTimer);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, closeIntro]);

  useEffect(() => {
    if (!visible) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    if (previousFocusRef.current === null) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : document.body;
    }
    skipButtonRef.current?.focus();
  }, [visible]);

  if (!visible) return null;

  return (
    <section
      aria-label="NyumbaCare opening scene"
      aria-describedby="nyumbacare-intro-title"
      aria-modal="true"
      className="opening-intro fixed inset-0 z-[100] flex min-h-svh items-center justify-center overflow-hidden bg-ink text-paper"
      data-closing={closing}
      role="dialog"
    >
      <img
        src={heroImage}
        alt=""
        width={1920}
        height={1088}
        className="opening-intro__image absolute inset-0 h-full w-full object-cover"
      />
      <div className="opening-intro__veil absolute inset-0" aria-hidden="true" />
      <Button
        ref={skipButtonRef}
        type="button"
        variant="ghost"
        className="opening-intro__skip absolute z-10 rounded-full px-4 text-paper hover:bg-paper/10 hover:text-paper"
        onClick={closeIntro}
      >
        Skip intro
      </Button>
      <div className="opening-intro__content relative z-10 flex w-full flex-col items-center px-6 text-center">
        <img
          src={logo.url}
          alt="NyumbaCare Kenya"
          className="opening-intro__logo h-14 w-auto object-contain md:h-20"
        />
        <div className="opening-intro__rule mt-8 h-px w-20 bg-primary" aria-hidden="true" />
        <p className="eyebrow mt-6">Kilifi · Kenyan Coast</p>
        <h1 id="nyumbacare-intro-title" className="opening-intro__title mt-5 max-w-4xl font-display text-5xl leading-[0.98] text-paper md:text-7xl">
          Your Space.<br />Exceptional Care.
        </h1>
      </div>
    </section>
  );
}