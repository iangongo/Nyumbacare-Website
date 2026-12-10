import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-villa.jpg";
import { Reveal } from "@/components/site/Reveal";
import { ServicesGrid, ProcessTimeline, CTA } from "@/components/site/Sections";
import { OpeningIntro } from "@/components/site/OpeningIntro";
import { contact } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [ { title: "NyumbaCare Kenya — Your Space. Exceptional Care." }, { name: "description", content: "Specialized deep cleaning for coastal villas, homes and properties in Kilifi, Kenya." }, { property: "og:title", content: "NyumbaCare Kenya — Your Space. Exceptional Care." }, { property: "og:description", content: "Specialized deep cleaning for coastal villas, homes and properties in Kilifi, Kenya." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Home,
});

function Home() {
  return (
    <>
      <OpeningIntro heroImage={hero} />
      <section className="relative flex min-h-svh items-end overflow-hidden pt-32">
        <img src={hero} alt="Coastal villa in Kilifi at dusk" width={1920} height={1088} className="hero-image absolute inset-0 h-full w-full object-cover animate-kenburns" />
        <div className="hero-overlay absolute inset-0 bg-linear-to-t from-background via-background/40 to-background/30" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 md:pb-24">
          <p className="eyebrow animate-rise" style={{ animationDelay: "300ms" }}>Kilifi · Kenyan Coast</p>
          <h1 className="mt-6 text-6xl leading-[0.95] md:text-8xl lg:text-[8.5rem] animate-rise" style={{ animationDelay: "500ms" }}>
            Your Space.<br /><em className="text-primary">Exceptional</em> Care.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-foreground/80 animate-rise" style={{ animationDelay: "800ms" }}>
            Specialized deep cleaning services for coastal holiday villas, private residences and commercial properties
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-rise" style={{ animationDelay: "1000ms" }}>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="btn-coral">Book on WhatsApp</a>
            <Link to="/services" className="btn-ghost">Our services</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-32">
        <Reveal><p className="eyebrow">Services</p><h2 className="mt-4 mb-16 max-w-3xl text-5xl md:text-7xl">Precision for every surface.</h2></Reveal>
        <ServicesGrid />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-32">
        <Reveal><p className="eyebrow">The Process</p><h2 className="mt-4 mb-16 text-5xl md:text-7xl">Four stages. Zero compromise.</h2></Reveal>
        <ProcessTimeline />
      </section>
      <CTA />
    </>
  );
}
