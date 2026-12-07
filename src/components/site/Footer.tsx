import { Link } from "@tanstack/react-router";
import logo from "@/assets/nyumba-logo-light.png.asset.json";
import { contact } from "./data";
import { InstagramIcon, LinkedInIcon, MailIcon, PinIcon, WhatsAppIcon, XIcon } from "./Icons";

export function Socials() {
  const items = [
    { href: contact.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
    { href: `mailto:${contact.email}`, label: "Email", Icon: MailIcon },
    { href: contact.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: contact.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: contact.x, label: "X", Icon: XIcon },
  ];
  return (
    <div className="flex gap-3">
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" aria-label={label}
          className="grid h-11 w-11 place-items-center border border-border text-foreground/80 transition-all duration-500 hover:border-primary hover:text-primary hover:glow">
          <Icon />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="NyumbaCare" className="brand-logo h-16 w-auto" />
          <p className="mt-6 max-w-xs text-sm text-muted-foreground">Specialized deep cleaning for premium homes, villas and commercial properties on the Kenyan Coast.</p>
        </div>
        <div className="space-y-4 text-sm">
          <p className="eyebrow">Reach us</p>
          <a className="block hover:text-primary" href={contact.whatsapp} target="_blank" rel="noreferrer">{contact.phoneDisplay}</a>
          <a className="block hover:text-primary" href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className="flex gap-2 text-muted-foreground hover:text-primary" href={contact.maps} target="_blank" rel="noreferrer"><PinIcon /> {contact.address}</a>
        </div>
        <div className="space-y-6">
          <p className="eyebrow">Follow</p>
          <Socials />
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Link to="/services" className="hover:text-primary">Services</Link>
            <Link to="/careers" className="hover:text-primary">Careers</Link>
            <Link to="/contact" className="hover:text-primary">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs tracking-[0.2em] text-muted-foreground">© {new Date().getFullYear()} NYUMBACARE KENYA · KILIFI</div>
    </footer>
  );
}
