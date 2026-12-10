import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ProcessTimeline, CTA } from "@/components/site/Sections";

export const Route = createFileRoute("/process")({
  head: () => ({ meta: [ { title: "Our Process — NyumbaCare Kenya" }, { name: "description", content: "From initial assessment to project handover: the NyumbaCare four-stage process." }, { property: "og:title", content: "Our Process — NyumbaCare Kenya" }, { property: "og:description", content: "From initial assessment to project handover: the NyumbaCare four-stage process." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: () => (
    <>
      <PageIntro eyebrow="The 4-Stage Process" title="From assessment to handover.">Transparent, supervised and held to a multi-point quality checklist.</PageIntro>
      <section className="mx-auto max-w-7xl px-6 pb-16"><ProcessTimeline /></section>
      <CTA />
    </>
  ),
});
