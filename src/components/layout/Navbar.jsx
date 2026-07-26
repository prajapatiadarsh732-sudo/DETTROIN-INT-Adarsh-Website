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
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-800 bg-slate-950/90 shadow-xl shadow-black/20 backdrop-blur-xl"
            : "border-b border-white/10 bg-slate-950/80 backdrop-blur-md"
        }`}
      >
        <Container className="flex h-[72px] items-center justify-between sm:h-[82px]">
          {/* School Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;

              if (link.dropdown) {
                const isDropdownOpen = openDropdown === link.label;

                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((previous) =>
                          previous === link.label ? null : link.label
                        )
                      }
                      className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                        isActive
                          ? "bg-amber-400/10 text-amber-400"
                          : "text-slate-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>

                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          isDropdownOpen
                            ? "rotate-180 text-amber-400"
                            : ""
                        }`}
                      />
                    </button>

                    {/* Desktop Dropdown Menu */}
                    {isDropdownOpen && (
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
                  className={`relative rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    isActive
                      ? "bg-amber-400/10 text-amber-400"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}

                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-amber-400" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Apply Button */}
          <div className="hidden items-center gap-4 lg:flex">
            <Button
              as="a"
              href="#admission"
              variant="primary"
              className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-6 py-2.5 font-black text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400"
            >
              <Sparkles size={15} className="fill-current" />
              Apply Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-amber-400 transition-colors hover:bg-slate-800 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </Container>
      </header>

      {/* 
        MobileMenu is deliberately outside the sticky header.
        This allows the fixed drawer to use the complete screen height.
      */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeId={activeId}
      />
    </>
  );
}