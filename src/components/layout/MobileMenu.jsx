import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronDown } from "lucide-react";
import Button from "../common/Button";
import Logo from "../common/Logo";
import { navLinks } from "../../data/navLinks";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

/**
 * Full-screen slide-in mobile nav. Locks body scroll while open, closes
 * automatically after any link is tapped, and its one dropdown
 * (Academics) expands as an inline accordion instead of a hover menu.
 */
export default function MobileMenu({ open, onClose, activeId }) {
  const [openAccordion, setOpenAccordion] = useState(null);

  useLockBodyScroll(open);

  const handleLinkClick = () => {
    setOpenAccordion(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-navy-950/50 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
            className="fixed right-0 top-0 z-[70] h-full w-[86%] max-w-sm bg-white shadow-2xl lg:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-black/5">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-navy-900 hover:bg-cream-100"
              >
                <X size={22} />
              </button>
            </div>

            <nav
              aria-label="Mobile primary"
              className="flex-1 overflow-y-auto px-3 py-4"
            >
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeId === id;

                if (link.dropdown) {
                  const isOpen = openAccordion === link.label;
                  return (
                    <div key={link.label} className="border-b border-black/5">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? null : link.label)
                        }
                        aria-expanded={isOpen}
                        className={`flex w-full items-center justify-between px-3 py-3.5 text-base font-semibold ${
                          isActive ? "text-navy-900" : "text-ink-700"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-2">
                              {link.dropdown.map((item) => (
                                <a
                                  key={item.label}
                                  href={item.href}
                                  onClick={handleLinkClick}
                                  className="block px-6 py-2.5 text-sm text-ink-500 hover:text-navy-900"
                                >
                                  {item.label}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`block border-b border-black/5 px-3 py-3.5 text-base font-semibold ${
                      isActive ? "text-navy-900" : "text-ink-700"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="p-5 border-t border-black/5">
              <Button
                as="a"
                href="#admission"
                variant="primary"
                className="w-full"
                onClick={handleLinkClick}
              >
                Apply Now
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
