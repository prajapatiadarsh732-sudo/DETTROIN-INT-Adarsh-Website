// Internal (in-page) anchors for the single-homepage build, per the
// "smooth scroll to homepage sections" requirement.
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Academics",
    href: "#academics",
    dropdown: [
      { label: "Pre-Primary School", href: "#academics" },
      { label: "Primary School", href: "#academics" },
      { label: "Middle School", href: "#academics" },
      { label: "Daycare", href: "#academics" },
    ],
  },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
