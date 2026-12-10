import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ServicesGrid, CTA } from "@/components/site/Sections";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [ { title: "Services — NyumbaCare Kenya" }, { name: "description", content: "Post-construction, villa turnaround, seasonal deep cleaning and upholstery care in Kilifi." }, { property: "og:title", content: "Services — NyumbaCare Kenya" }, { property: "og:description", content: "Post-construction, villa turnaround, seasonal deep cleaning and upholstery care in Kilifi." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: () => (
    <>
      <PageIntro eyebrow="Services 01 — 04" title="Specialized Cleaning for premium properties">Four disciplines, one uncompromising standard.</PageIntro>
      <section className="mx-auto max-w-7xl px-6 pb-16"><ServicesGrid /></section>
      <CTA />
    </>
  ),
});
