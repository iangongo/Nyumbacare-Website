import { createFileRoute } from "@tanstack/react-router";
import materials from "@/assets/materials.jpg";
import { PageIntro, CTA } from "@/components/site/Sections";
import { Reveal } from "@/components/site/Reveal";
import { TiltCard } from "@/components/site/TiltCard";

const pillars = [
  { t: "Material Expertise", b: "Porous coral stone, terrazzo, structural glass and local hardwoods — treated with correct tools and pH-neutral products so nothing is scratched or chemically damaged." },
  { t: "Airtight Reliability", b: "Aligned to fast real estate handovers and strict turnaround windows. Consistent results on schedule, without client supervision." },
  { t: "Absolute Discretion", b: "A strict zero-disclosure framework protecting owner identities, property locations and interior assets." },
];
const values = [["Respect", "We treat your property, time and privacy with the highest regard."], ["Thoroughness", "Every job complete, top to bottom. No skipped steps, no cut corners."], ["Excellence", "Not just done — a flawless finish, every single time."]];

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [ { title: "About Us — NyumbaCare Kenya" }, { name: "description", content: "Specialized deep cleaning in Kilifi: material expertise, reliability and absolute discretion." }, { property: "og:title", content: "About Us — NyumbaCare Kenya" }, { property: "og:description", content: "Specialized deep cleaning in Kilifi: material expertise, reliability and absolute discretion." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro eyebrow="About Us · Est. 2025" title="A sanctuary deserves more than a clean." />
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-16 md:grid-cols-2">
        <Reveal><img src={materials} alt="Terrazzo floor and coral stone wall" loading="lazy" width={1200} height={1408} className="w-full object-cover" /></Reveal>
        <Reveal delay={200}>
          <p className="eyebrow">A welcome note</p>
          <blockquote className="mt-6 font-display text-3xl leading-snug md:text-4xl">“The word ‘Nyumba’ represents more than a building — it is your sanctuary, your legacy, and your most valuable investment.”</blockquote>
          <p className="mt-8 text-muted-foreground leading-relaxed">We established our roots in Kilifi because we saw a gap between high-volume, generic cleaning and the meticulous care the coast’s premium homes deserve. We don’t just manage mess — we preserve and elevate environments. Our commitment is uncompromising: elite precision, total reliability, and absolute discretion.</p>
          <p className="mt-8 font-display text-2xl">Kelvin Gongo</p>
          <p className="text-xs uppercase tracking-[0.25em] text-primary">Managing Director</p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-32">
        <Reveal><p className="eyebrow">Why NyumbaCare</p><h2 className="mt-4 mb-16 text-5xl md:text-6xl">Built on three promises.</h2></Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.t} delay={i * 150}>
              <TiltCard className="glass h-full p-10"><div className="relative"><span className="eyebrow">0{i + 1}</span><h3 className="mt-6 text-3xl">{p.t}</h3><p className="mt-4 text-muted-foreground">{p.b}</p></div></TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-3">
          {values.map(([t, b], i) => (
            <Reveal key={t} delay={i * 150}><p className="font-display text-6xl text-primary">0{i + 1}.</p><h3 className="mt-4 text-4xl">{t}</h3><p className="mt-3 opacity-70">{b}</p></Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
