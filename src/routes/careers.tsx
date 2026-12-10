import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Sections";
import { Reveal } from "@/components/site/Reveal";
import { TiltCard } from "@/components/site/TiltCard";
import { contact, jobs } from "@/components/site/data";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [ { title: "Careers — NyumbaCare Kenya" }, { name: "description", content: "Join NyumbaCare's vetted team of cleaning specialists in Kilifi. View active job openings." }, { property: "og:title", content: "Careers — NyumbaCare Kenya" }, { property: "og:description", content: "Join NyumbaCare's vetted team of cleaning specialists in Kilifi. View active job openings." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <PageIntro eyebrow="Careers · Active alerts" title="Join the standard.">We hire meticulous, discreet people and train them in specialist surface care.</PageIntro>
      <section className="mx-auto max-w-7xl space-y-6 px-6 pb-32">
        {jobs.map((j, i) => (
          <Reveal key={j.title} delay={i * 120}>
            <TiltCard className="glass p-8 md:p-12">
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-3"><span className="h-2 w-2 animate-pulse rounded-full bg-primary glow" /><span className="eyebrow">Now hiring · {j.type}</span></div>
                  <h2 className="mt-4 text-4xl">{j.title}</h2>
                  <p className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">{j.location}</p>
                  <p className="mt-4 max-w-2xl text-muted-foreground">{j.body}</p>
                </div>
                <a className="btn-coral shrink-0" href={`mailto:${contact.email}?subject=${encodeURIComponent("Application: " + j.title)}`}>Apply</a>
              </div>
            </TiltCard>
          </Reveal>
        ))}
        <p className="pt-6 text-center text-sm text-muted-foreground">Don’t see your role? Send your CV to <a className="text-primary" href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </section>
    </>
  );
}
