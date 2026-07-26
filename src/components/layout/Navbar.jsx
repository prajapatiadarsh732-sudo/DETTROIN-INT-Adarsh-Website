import { useEffect, useState } from "react";
import { ChevronDown, Menu, Sparkles } from "lucide-react";
import Container from "../common/Container";
import Logo from "../common/Logo";
import Button from "../common/Button";
import MobileMenu from "./MobileMenu";
import { navLinks } from "../../data/navLinks";
import { useScrollSpy } from "../../hooks/useScrollSpy";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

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
          ? "bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 shadow-xl shadow-black/20"
          : "bg-slate-950/80 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <Container className="flex h-[72px] sm:h-[82px] items-center justify-between">
        {/* School Logo */}
        <Logo />

        {/* Desktop Navigation */}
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
                    className={`flex items-center gap-1.5 px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                      isActive
                        ? "text-amber-400 bg-amber-400/10"
                        : "text-slate-200 hover:text-white hover:bg-white/10"
                    }`}
                    aria-expanded={openDropdown === link.label}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === link.label ? null : link.label
                      )
                    }
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        openDropdown === link.label ? "rotate-180 text-amber-400" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {openDropdown === link.label && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-2xl"
                    >
                      {link.dropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-amber-400/15 hover:text-amber-300"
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
                className={`relative px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                  isActive
                    ? "text-amber-400 bg-amber-400/10"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-4 rounded-full bg-amber-400" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Header Right Action Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Button
            as="a"
            href="#admission"
            variant="primary"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-1.5"
          >
            <Sparkles size={15} className="fill-current" />
            Apply Now
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-amber-400 hover:bg-slate-800"
        >
          <Menu size={22} />
        </button>
      </Container>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeId={activeId}
      />
    </header>
  );
}