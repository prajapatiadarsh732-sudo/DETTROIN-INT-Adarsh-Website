# Excellence International School — Website Redesign

A modern, responsive rebuild of the Excellence International School
(Aligarh) website, built with React + Vite + Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build (outputs to dist/)
```

## Important note on images

The Hero, About, and Gallery sections currently reference real school
photos hotlinked directly from the original site's WordPress media
library (e.g. `Home-Banner-002.jpg.jpeg`). This was necessary because
the sandbox this project was built in could not reach the school's
domain to download the files directly.

**Before deploying to production**, download these images and place
them in `src/assets/images/`, then update the `HERO_IMAGE`,
`ABOUT_IMAGE`, and `galleryImages` constants in:
- `src/components/sections/Hero.jsx`
- `src/components/sections/About.jsx`
- `src/data/gallery.js`

to import from local assets instead of the remote URL. This avoids
depending on the old site staying online and gives you full control
over image optimization.

## Project structure

See `src/components`, `src/data`, `src/hooks`, and `src/utils` for the
full component/data breakdown — everything is organized per the
original development plan (TopBar/Navbar → Hero → Admission Enquiry →
About/Vision-Mission → Academics → Why Choose Us → Facilities → Core
Values → Testimonials → Gallery → FAQ → Contact → Footer).

## Tech stack

React 19, Vite, Tailwind CSS v4, Framer Motion, lucide-react (icons),
React Router DOM (installed, not yet used — homepage-only build).

## Content sourcing

All school information (programs, values, testimonials, FAQs, contact
details, social links) is sourced directly from the live
excellenceinternationalschool.com website. Nothing has been invented.
