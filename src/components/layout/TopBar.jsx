import { Phone, Mail } from "lucide-react";
import Container from "../common/Container";
import { siteInfo } from "../../data/siteInfo";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "../common/SocialIcons";

/**
 * Thin utility strip above the main navbar: quick contact + social links.
 * Hidden on small mobile to save vertical space where it matters most.
 */
export default function TopBar() {
  return (
    <div className="hidden bg-navy-950 text-xs text-white/85 sm:block sm:text-sm">
      <Container className="flex h-10 items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href={`tel:${siteInfo.phone}`}
            className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
          >
            <Phone size={14} strokeWidth={2} />
            <span>{siteInfo.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${siteInfo.emailPrimary}`}
            className="hidden md:flex items-center gap-1.5 hover:text-gold-400 transition-colors"
          >
            <Mail size={14} strokeWidth={2} />
            <span>{siteInfo.emailPrimary}</span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-white/60">Follow Us:</span>
          <a
            href={siteInfo.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Facebook"
            className="hover:text-gold-400 transition-colors"
          >
            <FacebookIcon size={15} />
          </a>
          <a
            href={siteInfo.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
            className="hover:text-gold-400 transition-colors"
          >
            <InstagramIcon size={15} />
          </a>
          <a
            href={siteInfo.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Subscribe on YouTube"
            className="hover:text-gold-400 transition-colors"
          >
            <YoutubeIcon size={15} />
          </a>
        </div>
      </Container>
    </div>
  );
}
