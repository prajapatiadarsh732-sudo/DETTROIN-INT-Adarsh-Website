import { useEffect, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import Container from "../common/Container";
import Logo from "../common/Logo";
import Button from "../common/Button";
import MobileMenu from "./MobileMenu";
import { navLinks } from "../../data/navLinks";
import { useScrollSpy } from "../../hooks/useScrollSpy";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

/**
 * Sticky navbar: transparent-ish over the hero, solidifies with a shadow
 * once the page scrolls. Desktop shows inline links + one dropdown
 * (Academics); mobile hands off to <MobileMenu />.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-navy-900/8 shadow-[0_8px_35px_rgba(7,20,38,.08)]"
          : "bg-white/85 backdrop-blur-xl border-b border-white/40"
      }`}
    >
      <Container className="flex h-[72px] sm:h-[82px] items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeId === id;

            if (link.dropdown) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-1 px-4 py-2.5 text-sm font-bold rounded-xl transition-all ${
                      isActive ? "text-navy-900" : "text-ink-700"
                    } hover:text-navy-900 hover:bg-cream-100`}
                    aria-expanded={openDropdown === link.label}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === link.label ? null : link.label
                      )
                    }
                  >
                    <span className={isActive ? "rule-accent" : ""}>
                      {link.label}
                    </span>
                    <ChevronDown size={15} />
                  </button>

                  {openDropdown === link.label && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-navy-900/8 bg-white/95 p-2 shadow-2xl backdrop-blur-xl"
                    >
                      {link.dropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-xl px-4 py-3 text-sm font-semibold text-ink-700 transition-colors hover:bg-cream-100 hover:text-navy-900"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2.5 text-sm font-bold rounded-xl transition-colors hover:text-navy-900 hover:bg-cream-100 ${
                  isActive ? "text-navy-900" : "text-ink-700"
                }`}
              >
                <span className={isActive ? "rule-accent" : ""}>
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button as="a" href="#admission" variant="primary">
            Apply Now
          </Button>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full text-navy-900 hover:bg-cream-100"
        >
          <Menu size={24} />
        </button>
      </Container>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeId={activeId}
      />
    </header>
  );
}
