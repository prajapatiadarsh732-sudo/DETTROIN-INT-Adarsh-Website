// Real photos hotlinked from the existing site's media library (no
// dedicated /gallery/ subpage content was retrievable, so homepage
// banner images are reused here — all genuine school photos).
// For production, download these and self-host from src/assets/images/.
const BASE =
  "https://excellenceinternationalschool.com/wp-content/uploads/2026/03";

export const galleryImages = [
  { id: "g1", src: `${BASE}/Home-Banner-02.jpg.jpeg`, alt: "Excellence International School campus view" },
  { id: "g2", src: `${BASE}/Home-Banner-1.png`, alt: "Students at Excellence International School" },
  { id: "g3", src: `${BASE}/Home-Banner-4-1.png`, alt: "Learning activities at Excellence International School" },
  { id: "g4", src: `${BASE}/Home-Banner-002.jpg.jpeg`, alt: "Excellence International School classroom life" },
  { id: "g5", src: `${BASE}/Home-Banner-003-scaled.png`, alt: "Excellence International School students engaged in activities" },
  { id: "g6", src: `${BASE}/Home-Banner-5-1-scaled.png`, alt: "Excellence International School campus and students" },
];
