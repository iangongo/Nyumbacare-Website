import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import coastalWaves from "@/assets/coastal-waves.mp3";
import logo from "@/assets/nyumba-logo-light.png.asset.json";
import { contact } from "./data";
import { EyeCareToggle, ThemeToggle } from "./Backdrop";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About Us" },
  { to: "/process", label: "Process" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Audio is opt-in; pause it in hidden tabs and resume only after the visitor enables it.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.14;
    const onVisibilityChange = () => {
      if (document.hidden) {
        audio.pause();
      } else if (audioEnabled) {
        void audio.play().catch(() => setAudioEnabled(false));
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [audioEnabled]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setAudioEnabled(false);
      return;
    }
    audio.volume = 0.14;
    void audio.play()
      .then(() => setAudioEnabled(true))
      .catch(() => setAudioEnabled(false));
  };

  const audioButton = (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-pressed={audioEnabled}
      aria-label={audioEnabled ? "Turn ambient waves off" : "Turn ambient waves on"}
      title="Ambient wave audio"
      onClick={toggleAudio}
      className="h-10 w-10 rounded-full border-border bg-transparent text-foreground/70 hover:border-primary hover:bg-transparent hover:text-primary"
    >
      {audioEnabled ? (
        <span className="sound-bars" aria-hidden="true"><span /><span /><span /><span /></span>
      ) : (
        <Waves aria-hidden="true" className="h-5 w-5" />
      )}
    </Button>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${scrolled || open ? "glass" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" onClick={() => setOpen(false)} aria-label="NyumbaCare home">
          <img src={logo.url} alt="NyumbaCare" className="brand-logo h-12 w-auto" />
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-xs uppercase tracking-[0.25em] text-foreground/75 transition-colors hover:text-primary" activeProps={{ className: "!text-primary" }}>
              {n.label}
            </Link>
          ))}
          <ThemeToggle />
          <EyeCareToggle />
          {audioButton}
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="btn-coral !px-5 !py-3">Book</a>
        </nav>
        <div className="flex items-center gap-2 md:hidden"><EyeCareToggle />{audioButton}
        <button className="p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
          <div className={`h-px w-7 bg-foreground transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <div className={`mt-1.5 h-px w-7 bg-foreground transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </button></div>
      </div>
      {open && (
        <nav className="flex flex-col gap-6 px-6 pb-10 pt-4 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-3xl">{n.label}</Link>
          ))}
          <div className="flex items-center justify-between border-y border-border py-3">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Appearance</span>
            <ThemeToggle showLabel />
          </div>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="btn-coral self-start">WhatsApp us</a>
        </nav>
      )}
      <audio ref={audioRef} src={coastalWaves} loop preload="none" aria-hidden="true" />
    </header>
  );
}
