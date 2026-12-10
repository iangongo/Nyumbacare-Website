import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  sessionId: z.string().min(8).max(64),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(40),
});

const PROFILE = {
  company: "NyumbaCare Kenya",
  base: "Kilifi, Kenyan Coast",
  md: "Kelvin Gongo (Managing Director)",
  meaning:
    "The word 'Nyumba' represents more than a physical building—it represents your sanctuary, your legacy, and your most valuable investments.",
  welcome:
    "NyumbaCare bridges the gap between high-volume generic cleaning and meticulous, high-detail care for coastal homes, hospitality properties, and commercial spaces—combining specialized surface-care techniques, eco-friendly products, and a vetted team with precision, reliability, and discretion.",
  about:
    "Based in Kilifi, NyumbaCare is a boutique premier deep-cleaning partner for main contractors, real estate developers, holiday villa managers, and estate owners.",
  whyUs:
    "- **Material & Surface Expertise:** Trained to treat porous coral stone, terrazzo, structural glass, and local hardwoods using proper tools and pH-neutral products without scratching or chemical damage.\n" +
    "- **Airtight Reliability:** Aligned with tight real estate handovers and turnaround windows—on schedule without requiring client supervision.\n" +
    "- **Absolute Discretion:** Strict zero-disclosure framework protecting owner identities, property locations, and interior assets.",
  vision:
    "To be the most trusted provider of deep cleaning services on the Kenyan coast, offering an unmatched standard of cleaning that restores and protects the value of our clients' properties.",
  mission:
    "To deliver an unmatched deep cleaning standard through technical expertise, precise surface care, and strict quality control, ensuring every property and premium finish is left genuinely clean and cared for.",
  values:
    "01. **Respect** — treating your property, time, and privacy with high regard, operating quietly, and protecting boundaries.\n" +
    "02. **Thoroughness** — completing every job from top to bottom without skipping steps, cutting corners, or leaving tasks half-done.\n" +
    "03. **Excellence** — holding ourselves to the highest standards for a flawless finish every time.",
  services:
    "1. **Post-Construction & Renovation Cleaning** — clears cement dust, paint splatters, plaster drips, and grout marks after builders finish without scratching new finishes.\n" +
    "2. **Holiday Villa & Rental Turnaround Cleaning** — works within check-in windows for hosts/managers: scrubs and sanitizes rooms, polishes coastal salt off glass, treats mold spots, and cleans deep inside cabinets and high shelves.\n" +
    "3. **Seasonal Residential Deep Cleaning** — refreshes coastal homes exposed to harsh weather: removes grime and dust, cares for delicate materials like coral stone and hardwoods, and pressure-washes patios, outdoor living areas, and pool surrounds.\n" +
    "4. **Specialized Fabric & Upholstery Care** — uses specialized equipment and fabric-safe formulas for carpets & rugs, and sofas, couches & mattresses to lift embedded dirt, stains, humidity, and odor-causing bacteria.\n" +
    "5. **Fumigation & Pest Control** — preventative and curative pest control starting with an inspection, followed by a tailored quotation, supervised treatment, and quality-checked handover.",
  process:
    "1. **Initial Assessment** — share property details, location, and desired service (with a site visit for post-construction or large properties to inspect materials, square footage, and surface needs).\n" +
    "2. **Tailored Quotation** — fixed-price quote within 24 hours of assessment covering scope, terms & conditions, timelines, and assigned team size.\n" +
    "3. **Supervised Execution** — trained, uniformed team arrives on schedule with required equipment, machines, and products under an on-site supervisor.\n" +
    "4. **Project Handover** — supervisor walks through the property with a completed multi-point quality control checklist before handing back the keys.",
  contact:
    "- **Phone / WhatsApp:** +254 184 172 735 (0184172735)\n" +
    "- **Email:** info@nyumbacarekenya.co.ke\n" +
    "- **Social:** @nyumbacarekenya\n" +
    "- **Office:** Shophouse Arcade, opposite Mephi Hospital, Mephi-Prison Road, Kilifi",
};

async function freeWebSummary(query: string): Promise<string | null> {
  const cleaned = query
    .replace(/^(what is|what are|who is|where is|tell me about|search for|look up)\s+/i, "")
    .replace(/[?.!]+$/g, "")
    .trim();
  if (!cleaned || cleaned.length < 2) return null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleaned.replace(/\s+/g, "_"))}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "NyumbaCareConcierge/1.0 (info@nyumbacarekenya.co.ke)" },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as { title?: string; extract?: string };
    if (data.extract) {
      return `From a quick general lookup on **${data.title ?? cleaned}**:\n\n${data.extract}\n\nFor anything specific to **NyumbaCare Kenya**, feel free to ask about our services, process, or tap **Send Report to WhatsApp** below.`;
    }
  } catch {
    // Ignore network/timeout errors in free mode
  }
  return null;
}

async function buildConciergeReply(rawText: string): Promise<string> {
  const text = rawText.trim();
  const q = text.toLowerCase();

  const isGreeting =
    /^(hi|hello|hey|habari|sasa|karibu|good morning|good afternoon|good evening|morning|afternoon|evening|how are you|how r u|how are u|upo)\b/.test(
      q,
    ) || q === "ho";

  if (isGreeting && q.length < 35) {
    return (
      "Karibu! It is a pleasure to welcome you to **NyumbaCare Kenya**—I'm doing well, thank you for asking, and I'm here to assist you politely and discreetly.\n\n" +
      "I can share details from our company profile—including our **services**, **4-stage process**, **vision, mission & values**, **why clients choose us**, or **Kilifi contact info**—or help you prepare a quote via **Send Report to WhatsApp** below."
    );
  }

  if (q.includes("thank") || q.includes("asante") || q.includes("appreciate")) {
    return (
      "You are very welcome! It is a privilege to assist you. Please let me know if you would like details on a specific service, our process, or a quote—or tap **Send Report to WhatsApp** below anytime."
    );
  }

  if (q.includes("managing director") || q.includes("owner") || q.includes("founder") || q.includes("kelvin") || q.includes("who runs") || q.includes("who leads")) {
    return (
      `NyumbaCare Kenya is led by **${PROFILE.md}**, based in **${PROFILE.base}**.\n\n` +
      `${PROFILE.welcome}`
    );
  }

  if (q.includes("nyumba") && (q.includes("mean") || q.includes("word") || q.includes("name"))) {
    return `**Meaning of "Nyumba":**\n\n${PROFILE.meaning}`;
  }

  if (q.includes("vision") && q.includes("mission")) {
    return `**Vision:** ${PROFILE.vision}\n\n**Mission:** ${PROFILE.mission}`;
  }
  if (q.includes("vision")) {
    return `**Our Vision:**\n\n${PROFILE.vision}`;
  }
  if (q.includes("mission")) {
    return `**Our Mission:**\n\n${PROFILE.mission}`;
  }
  if (q.includes("value") || q.includes("respect") || q.includes("thorough") || q.includes("excellence")) {
    return `**Our Core Values:**\n\n${PROFILE.values}`;
  }

  if (q.includes("why choose") || q.includes("why us") || q.includes("coral") || q.includes("terrazzo") || q.includes("discretion") || q.includes("material")) {
    return `**Why Choose NyumbaCare:**\n\n${PROFILE.whyUs}`;
  }

  if (q.includes("post-construction") || q.includes("renovation") || q.includes("cement") || q.includes("grout") || q.includes("builder")) {
    return (
      "**Post-Construction & Renovation Cleaning:**\n\n" +
      "Built for builders, developers, and owners right after construction or renovation wraps up. Our team clears cement dust, paint splatters, plaster drips, and grout marks from surfaces, windows, and corners without scratching or damaging new finishes.\n\n" +
      "Tap **Send Report to WhatsApp** below to share your property details and preferred date."
    );
  }

  if (q.includes("villa") || q.includes("turnaround") || q.includes("rental") || q.includes("holiday") || q.includes("check-in") || q.includes("mold") || q.includes("mould")) {
    return (
      "**Holiday Villa & Rental Turnaround Cleaning:**\n\n" +
      "Designed for hosts and luxury property managers within check-in windows—scrubbing and sanitizing rooms, polishing coastal salt off glass, treating mold spots, and cleaning deep inside cabinets and high shelves before guest arrivals."
    );
  }

  if (q.includes("seasonal") || q.includes("residential") || q.includes("patio") || q.includes("pool") || q.includes("outdoor") || q.includes("hardwood")) {
    return (
      "**Seasonal Residential Deep Cleaning:**\n\n" +
      "A heavy-duty refresh for coastal homes exposed to coastal weather—removing grime and dust, caring for delicate local materials like coral stone and hardwoods, and pressure-washing patios, outdoor living areas, and pool surrounds."
    );
  }

  if (q.includes("fabric") || q.includes("upholstery") || q.includes("carpet") || q.includes("rug") || q.includes("sofa") || q.includes("couch") || q.includes("mattress")) {
    return (
      "**Specialized Fabric & Upholstery Care:**\n\n" +
      "Uses specialized equipment and fabric-safe formulas to extract embedded dirt, tough stains, humidity, and odor-causing bacteria from **carpets & rugs** and **sofas, couches & mattresses**."
    );
  }

  if (q.includes("pest") || q.includes("fumigat") || q.includes("termite") || q.includes("roach") || q.includes("bedbug") || q.includes("mosquito") || q.includes("ant") || q.includes("rodent")) {
    return (
      "**Fumigation & Pest Control:**\n\n" +
      "We offer preventative and curative pest control starting with an **inspection**, followed by a **tailored quotation**, **supervised treatment**, and a **quality-checked handover**.\n\n" +
      "Tap **Send Report to WhatsApp** below with your pest type, how long it has been an issue, and if children or pets live there."
    );
  }

  if (q.includes("service") || q.includes("offer") || q.includes("clean")) {
    return `**NyumbaCare Services:**\n\n${PROFILE.services}\n\nTap **Send Report to WhatsApp** below to start a quote.`;
  }

  if (q.includes("process") || q.includes("how") || q.includes("24 hours") || q.includes("checklist") || q.includes("quote") || q.includes("price") || q.includes("cost")) {
    return `**Our 4-Stage Process:**\n\n${PROFILE.process}\n\nTap **Send Report to WhatsApp** below or contact **+254 184 172 735** / **info@nyumbacarekenya.co.ke**.`;
  }

  if (q.includes("contact") || q.includes("location") || q.includes("address") || q.includes("kilifi") || q.includes("mephi") || q.includes("phone") || q.includes("whatsapp") || q.includes("email") || q.includes("where")) {
    return `**Contact NyumbaCare Kenya:**\n\n${PROFILE.contact}`;
  }

  if (q.includes("about") || q.includes("company") || q.includes("profile") || q.includes("welcome")) {
    return `**About NyumbaCare:**\n\n${PROFILE.about}\n\n${PROFILE.welcome}`;
  }

  const webLookup = await freeWebSummary(text);
  if (webLookup) return webLookup;

  return (
    "I'm here to help with **NyumbaCare Kenya**—from our company profile, values, and services to our 4-stage process and Kilifi contact details.\n\n" +
    "You can also tap **Send Report to WhatsApp** below to reach us directly on **+254 184 172 735** or email **info@nyumbacarekenya.co.ke**."
  );
}

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const last = data.messages[data.messages.length - 1]!;
    if (last.role !== "user") {
      throw new Error("Last message must be from the visitor");
    }

    const reply = await buildConciergeReply(last.content);

    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin.from("chat_messages").insert([
          { session_id: data.sessionId, role: "user", content: last.content },
          { session_id: data.sessionId, role: "assistant", content: reply },
        ]);
        if (error) console.error("chat save failed", error.message);
      } catch (e) {
        console.error("supabase logging skipped", e);
      }
    }

    return { reply, error: null as string | null };
  });