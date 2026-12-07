/**
 * Backdrop — a quiet, fixed photographic layer behind every page.
 * Picks a different coastal texture per page and keeps it heavily dimmed
 * so the text always stays the focus.
 */
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import palms from "@/assets/bg-palms.jpg";
import ocean from "@/assets/bg-ocean.jpg";
import stone from "@/assets/bg-stone.jpg";

const byPath: Record<string, string> = {
  "/": ocean, "/services": stone, "/about": palms,
  "/process": ocean, "/careers": palms, "/contact": stone,
};

export function Backdrop() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const src = byPath[path] ?? ocean;

  // Apply a small, shared pointer-and-scroll offset to the page and hero imagery.
  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointerX = 0;
    let pointerY = 0;
    let scrollShift = 0;
    let frame = 0;

    const resetParallax = () => {
      root.style.setProperty("--parallax-x", "0px");
      root.style.setProperty("--parallax-y", "0px");
    };
    const applyParallax = () => {
      frame = 0;
      if (reducedMotion.matches || root.classList.contains("eyecare")) {
        resetParallax();
        return;
      }
      root.style.setProperty("--parallax-x", `${pointerX}px`);
      root.style.setProperty("--parallax-y", `${pointerY + scrollShift}px`);
    };
    const scheduleParallax = () => {
      if (frame === 0) frame = window.requestAnimationFrame(applyParallax);
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointer.matches) return;
      pointerX = ((event.clientX / window.innerWidth) - 0.5) * -10;
      pointerY = ((event.clientY / window.innerHeight) - 0.5) * -6;
      scheduleParallax();
    };
    const handleScroll = () => {
      const range = Math.max(window.innerHeight * 2, 1);
      scrollShift = -(Math.min(window.scrollY, range) / range) * 4;
      scheduleParallax();
    };
    const observer = new MutationObserver(scheduleParallax);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    reducedMotion.addEventListener("change", scheduleParallax);
    scheduleParallax();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      reducedMotion.removeEventListener("change", scheduleParallax);
      observer.disconnect();
      if (frame !== 0) window.cancelAnimationFrame(frame);
      root.style.removeProperty("--parallax-x");
      root.style.removeProperty("--parallax-y");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img key={src} src={src} alt="" width={1920} height={1088} className="backdrop-img h-full w-full object-cover" />
      <div className="backdrop-overlay absolute inset-0 bg-linear-to-b from-background/55 via-background/65 to-background/90" />
    </div>
  );
}

/** Visitor-selected appearance mode, saved on this device across pages. */
export function ThemeToggle({ className = "", showLabel = false }: { className?: string; showLabel?: boolean }) {
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    const enabled = localStorage.getItem("nc-theme") === "light";
    setLightMode(enabled);
    document.documentElement.classList.toggle("light-mode", enabled);
  }, []);

  const toggleTheme = () => {
    const next = !lightMode;
    setLightMode(next);
    document.documentElement.classList.toggle("light-mode", next);
    localStorage.setItem("nc-theme", next ? "light" : "dark");
  };
  const nextMode = lightMode ? "dark" : "light";

  return (
    <Button
      type="button"
      variant="outline"
      size={showLabel ? "sm" : "icon"}
      aria-pressed={lightMode}
      aria-label={`Switch to ${nextMode} mode`}
      title={`Switch to ${nextMode} mode`}
      onClick={toggleTheme}
      className={`border-border bg-transparent text-foreground/70 shadow-none hover:border-primary hover:bg-transparent hover:text-primary ${showLabel ? "h-10 justify-start rounded-md px-3" : "h-10 w-10 rounded-full"} ${className}`}
    >
      {lightMode ? <Moon aria-hidden="true" className="h-5 w-5" /> : <Sun aria-hidden="true" className="h-5 w-5" />}
      {showLabel && <span>{lightMode ? "Dark mode" : "Light mode"}</span>}
    </Button>
  );
}

/** Eye-comfort toggle: warmer, softer, lower-contrast viewing. Saved on device. */
export function EyeCareToggle({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(localStorage.getItem("nc-eyecare") === "1"); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("eyecare", on);
    localStorage.setItem("nc-eyecare", on ? "1" : "0");
  }, [on]);
  return (
    <button type="button" onClick={() => setOn(!on)} aria-pressed={on} aria-label="Eye comfort mode" title="Eye comfort mode"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${on ? "border-primary text-primary" : "border-border text-foreground/70 hover:text-primary"} ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
    </button>
  );
}
