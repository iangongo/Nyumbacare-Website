import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Sections";
import { Reveal } from "@/components/site/Reveal";
import { TiltCard } from "@/components/site/TiltCard";
import { Socials } from "@/components/site/Footer";
import { contact } from "@/components/site/data";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [ { title: "Contact — NyumbaCare Kenya" }, { name: "description", content: "WhatsApp, email or visit NyumbaCare at Shophouse Arcade, Mephi-Prison Road, Kilifi." }, { property: "og:title", content: "Contact — NyumbaCare Kenya" }, { property: "og:description", content: "WhatsApp, email or visit NyumbaCare at Shophouse Arcade, Mephi-Prison Road, Kilifi." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Contact,
});

function Contact() {
  const cards = [
    { k: "WhatsApp", v: contact.phoneDisplay, href: contact.whatsapp },
    { k: "Email", v: contact.email, href: `mailto:${contact.email}` },
    { k: "Instagram", v: "@nyumbacarekenya", href: contact.instagram },
    { k: "Visit", v: contact.address, href: contact.maps },
  ];
  return (
    <>
      <PageIntro eyebrow="Contact" title="We look forward to hearing from you." />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-16 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.k} delay={i * 100}>
            <a href={c.href} target={c.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" className="block">
              <TiltCard className="glass p-10 transition-colors hover:border-primary">
                <div className="relative"><p className="eyebrow">{c.k}</p><p className="mt-4 font-display text-3xl break-words">{c.v}</p><p className="mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground group-hover:text-primary">Open →</p></div>
              </TiltCard>
            </a>
          </Reveal>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-32"><Reveal><p className="eyebrow mb-6">Also on</p><Socials /></Reveal></section>
    </>
  );
}
