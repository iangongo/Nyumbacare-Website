/**
 * Site content — single source of truth.
 * Every page (Services, Process, Careers, Contact, Footer) reads from here,
 * so updating a service, step, job or contact link only happens in this file.
 * The AI concierge's knowledge lives separately in src/lib/assistant.functions.ts —
 * keep the two in sync when services change.
 */

/** Contact channels used across buttons, footer and the concierge report. */
export const contact = {
  whatsapp: "https://wa.me/254184172735",
  phoneDisplay: "+254 184 172 735",
  email: "info@nyumbacarekenya.co.ke",
  instagram: "https://instagram.com/nyumbacarekenya",
  linkedin: "https://www.linkedin.com/company/nyumba-care-kenya/home",
  x: "https://x.com/nyumbacarekenya",
  address: "Shophouse Arcade, opposite Mephi Hospital, Mephi-Prison Road, Kilifi",
  maps: "https://www.google.com/maps/search/?api=1&query=Mephi+Hospital+Kilifi+Kenya",
};

/** Services 01–05. `body` is the card copy; `short` is used in compact lists. */
export const services = [
  { n: "01", title: "Post-Construction & Renovation", short: "Post-Construction",
    body: "We step in the moment the builders leave — lifting cement dust, paint splatter, plaster drips and grout haze from every surface without a single scratch on new finishes." },
  { n: "02", title: "Holiday Villa Turnaround", short: "Villa Turnaround",
    body: "Flawless resets inside tight check-in windows. Polished surfaces and fixtures, sanitised rooms, treated mould, and cabinets cleaned to the deepest shelf before VIP arrivals." },
  { n: "03", title: "Seasonal Residential Deep Cleaning", short: "Seasonal Deep Clean",
    body: "A heavy-duty refresh for homes weathered by the coastal climate. Specialised stain removal, sanitation and polishing all floor types and surfaces." },
  { n: "04", title: "Fabric & Upholstery Care", short: "Upholstery Care",
    body: "Specialized deep cleaning for carpets, rugs, sofas and mattresses — removing embedded dust, stains, humidity and odour-causing bacteria with fabric-safe formulas." },
  { n: "05", title: "Fumigation & Pest Control", short: "Pest Control",
    body: "We provide both preventative and curative pest control solutions. Every property begins with an inspection, followed by a tailored quotation, supervised treatment, and a quality-checked handover." },
];

/** The 4-stage service protocol — applies to every service, pest control included. */
export const steps = [
  { n: "01", title: "Initial Assessment", body: "Share your property details, location and desired service. For larger or post-construction projects we arrange a brief site visit to inspect materials, square footage and surface needs." },
  { n: "02", title: "Tailored Quotation", body: "Within 24 hours of assessment you receive a transparent, fixed-price quote covering scope, terms, timelines and assigned team size." },
  { n: "03", title: "Supervised Execution", body: "Our trained, uniformed team arrives strictly on schedule with professional equipment and products, managed on-site by a dedicated supervisor." },
  { n: "04", title: "Project Handover", body: "Each area is inspected to make sure cleaning has been done to the highest standard. The supervisor then walks you through the handover checklist before returning the keys." },
];

/** Open roles on the Careers page. Apply buttons email contact.email. */
export const jobs = [
  { title: "Cleaning Specialist", type: "Full-time", location: "Kilifi", body: "Detail-driven technicians for villa, residential and post-construction deep cleans. Training on coral stone, terrazzo and glass care provided." },
  { title: "Site Supervisor", type: "Full-time", location: "Kilifi & Watamu", body: "Lead on-site teams, run quality-control checklists and own client handovers on premium projects." },
  { title: "Upholstery & Carpet Technician", type: "Contract", location: "Kenyan Coast", body: "Operate extraction machinery and treat fine fabrics, rugs and mattresses with fabric-safe formulas." },
];
