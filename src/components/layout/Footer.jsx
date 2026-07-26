import { MapPin, Phone, Mail } from "lucide-react";
import Container from "../common/Container";
import Logo from "../common/Logo";
import { siteInfo } from "../../data/siteInfo";
import { navLinks } from "../../data/navLinks";
import { academics } from "../../data/academics";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "../common/SocialIcons";

const quickLinks = navLinks.filter((link) => !link.dropdown);
const admissionLinks = [
  { label: "Admission Enquiry", href: "#admission" },
  { label: "Academic Programs", href: "#academics" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="premium-grid relative overflow-hidden bg-navy-950 text-white/80">
      <span className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />
      <Container className="relative py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.9fr_1.1fr] lg:gap-10">
          {/* School intro */}
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              {siteInfo.aboutShort}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all hover:-translate-y-1 hover:bg-gold-500 hover:text-navy-950"
              >
                <FacebookIcon size={15} />
              </a>
              <a
                href={siteInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all hover:-translate-y-1 hover:bg-gold-500 hover:text-navy-950"
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href={siteInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all hover:-translate-y-1 hover:bg-gold-500 hover:text-navy-950"
              >
                <YoutubeIcon size={15} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">
              Our Academics
            </h3>
            <ul className="mt-5 space-y-2.5">
              {academics.map((program) => (
                <li key={program.id}>
                  <a
                    href="#academics"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {program.name}
                  </a>
                </li>
              ))}
              {admissionLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">
              Contact Us
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
                <span className="text-sm text-white/70">{siteInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-gold-400" />
                <a
                  href={`tel:${siteInfo.phone}`}
                  className="text-sm text-white/70 hover:text-white"
                >
                  {siteInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-gold-400" />
                <a
                  href={`mailto:${siteInfo.emailPrimary}`}
                  className="text-sm text-white/70 hover:text-white break-all"
                >
                  {siteInfo.emailPrimary}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center gap-2 py-6 text-center text-xs text-white/45 sm:flex-row sm:justify-between">
          <span>
            © {year} {siteInfo.name}. All Rights Reserved.
          </span>
          <span>Designed as a UI redesign project</span>
        </Container>
      </div>
    </footer>
  );
}
