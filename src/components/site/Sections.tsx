/**
 * Shared page sections: page intro header, services grid,
 * interactive 4-stage process timeline and closing call-to-action.
 */
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";
import { services, steps } from "./data";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 pt-40">
      <p className="eyebrow animate-rise">{eyebrow}</p>
      <h1 className="mt-6 max-w-4xl text-5xl leading-[1.02] md:text-8xl animate-rise" style={{ animationDelay: "150ms" }}>{title}</h1>
      {children && <div className="mt-8 max-w-2xl text-lg text-muted-foreground animate-rise" style={{ animationDelay: "300ms" }}>{children}</div>}
    </section>
  );
}

/** Numbered service cards with tilt + coral spotlight on hover. Odd last card spans full width. */
export function ServicesGrid() {
  return (
    <div className="grid gap-px bg-border md:grid-cols-2">
      {services.map((s, i) => (
        <Reveal key={s.n} delay={i * 120} className={`bg-background ${services.length % 2 && i === services.length - 1 ? "md:col-span-2" : ""}`}>
          <TiltCard className="h-full bg-background p-10 md:p-14">
            <div className="relative">
              <span className="font-display text-7xl text-primary/90 transition-all duration-700 group-hover:text-primary md:text-8xl">{s.n}</span>
              <h3 className="mt-6 text-3xl md:text-4xl">{s.title}</h3>
              <div className="mt-5 h-px w-12 bg-primary transition-all duration-700 group-hover:w-32" />
              <p className="mt-6 max-w-md text-muted-foreground">{s.body}</p>
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

/** Hover/tap a stage to reveal its details; the coral rail fills to the active stage. */
export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const cur = steps[active]!;
  return (
    <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
      <div className="relative">
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
        <div className="absolute left-[11px] top-2 w-px bg-primary transition-all duration-700" style={{ height: `${(active / 3) * 100}%` }} />
        {steps.map((s, i) => (
          <button key={s.n} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
            className="relative flex w-full items-center gap-6 py-6 text-left">
            <span className={`relative z-10 h-6 w-6 rounded-full border transition-all duration-500 ${i <= active ? "border-primary bg-primary glow" : "border-border bg-background"}`} />
            <span className={`font-display text-3xl transition-colors duration-500 md:text-4xl ${i === active ? "text-foreground" : "text-foreground/35"}`}>
              <span className="mr-4 text-base tracking-[0.2em] text-primary">{s.n}</span>{s.title}
            </span>
          </button>
        ))}
      </div>
      <div key={active} className="glass self-center p-10 animate-rise md:p-14" style={{ animationDuration: "0.9s" }}>
        <p className="eyebrow">Stage {cur.n}</p>
        <h3 className="mt-4 text-4xl md:text-5xl">{cur.title}</h3>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{cur.body}</p>
      </div>
    </div>
  );
}

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 text-center">
      <Reveal>
        <p className="eyebrow">Begin</p>
        <h2 className="mx-auto mt-6 max-w-3xl text-5xl md:text-7xl">Let your property look and feel <em className="text-primary">new</em> again.</h2>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/254184172735" target="_blank" rel="noreferrer" className="btn-coral">Request a quote</a>
          <Link to="/process" className="btn-ghost">How we work</Link>
        </div>
      </Reveal>
    </section>
  );
}
