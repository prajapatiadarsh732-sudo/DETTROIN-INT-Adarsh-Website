# 🏫 Excellence International School Website

A modern and responsive frontend website created for **Excellence International School, Aligarh**. The project presents the school's academics, facilities, values, admission information, gallery, testimonials, FAQs, and contact details through a clean and premium user interface.

The website is built as a single-page React application with smooth navigation, responsive layouts, reusable components, form validation, and subtle animations.

## 🔗 Project Links

| Link              | URL                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------- |
| Live Demo         | [View Website](https://dettroin-int-adarsh-website.vercel.app/)                           |
| GitHub Repository | [View Repository](https://github.com/prajapatiadarsh732-sudo/DETTROIN-INT-Adarsh-Website) |
| Selected Website  | Excellence International School Website                                                   |

---

## 📌 Project Overview

This project is a frontend redesign of the Excellence International School website. The main objective was to improve the visual design and user experience while keeping the school's existing content and functionality unchanged.

The new interface uses a premium academic design system with navy, amber, ivory, and supporting accent colours. Bold typography, consistent spacing, modern cards, gradients, hover effects, and animations make the content easier to read and explore.

The website is suitable for desktop, tablet, and mobile devices.

---

## ✨ Key Features

* Responsive single-page school website
* Sticky navigation bar with active-section highlighting
* Desktop academics dropdown menu
* Animated mobile navigation drawer
* Smooth scrolling between homepage sections
* Hero section with an automatic image slider
* Admission enquiry form with frontend validation
* About, vision, and mission presentation
* Academic-stage cards with program details
* School facilities and development activities
* Core values section
* Parent testimonial slider
* Responsive school gallery
* Full-screen image lightbox with previous and next controls
* Keyboard navigation for the gallery lightbox
* Animated FAQ accordion
* Contact form with frontend validation
* Clickable phone, email, address, and social links
* Floating scroll-to-top button
* Reduced-motion accessibility support
* Clear keyboard focus states

---

## 📑 Website Sections

### 🏠 Home

The hero section introduces the school and its educational approach. It includes admission and campus call-to-action buttons, school highlights, key information, and an automatic image slider.

### 📝 Admission Enquiry

Parents can enter student and guardian details, select a class, and submit an admission enquiry. The form checks required fields, email format, and Indian phone number format before showing the success state.

### 🏫 About the School

This section explains the school's student-focused approach to academics, co-curricular activities, character development, discipline, and life skills.

### 🎯 Vision and Mission

The vision and mission cards present the school's purpose, educational goals, and commitment to preparing confident and responsible students.

### 📚 Academics

The academic section presents the following stages:

* Pre-Primary School
* Primary School
* Middle School
* Daycare

Each card includes a short description and important learning focus areas.

### ⭐ Why Choose Us

The website highlights the school's:

* Strong academic system
* Concept-based learning
* Experienced and dedicated faculty
* Safe and secure campus

### 🏆 Facilities

The facilities section covers:

* Sports and physical education
* Cultural and creative activities
* Transportation facility
* Personality development
* STREAM education
* Experiential learning

### 💎 Core Values

The school focuses on honesty, integrity, respect, discipline, compassion, and responsibility as an important part of student development.

### 💬 Testimonials

Parent feedback is displayed through an interactive slider with previous, next, and dot navigation controls.

### 🖼️ Gallery

The responsive gallery shows school and student activities. Images can be opened in a full-screen lightbox and viewed using buttons or keyboard arrow keys.

### ❓ Frequently Asked Questions

Common questions about the school's location, admissions, extracurricular activities, transportation, and educational approach are shown in an animated accordion.

### 📞 Contact

The contact section contains the school's address, phone number, email address, and a validated frontend contact form.

---

## 🛠️ Tech Stack

| Technology      | Purpose                                           |
| --------------- | ------------------------------------------------- |
| React 19        | Component-based user interface                    |
| Vite            | Development server and production build           |
| Tailwind CSS v4 | Responsive styling and design system              |
| Framer Motion   | Section, card, slider, menu, and modal animations |
| Lucide React    | Interface icons                                   |
| JavaScript ES6+ | Application logic and interactions                |
| HTML5           | Semantic page structure                           |

---

## 🎨 Design and User Experience

* Premium school-focused visual style
* Navy and amber brand foundation
* Warm neutral and supporting accent colours
* Bold and clearly visible headings
* Consistent spacing and reusable layouts
* Modern cards with borders, gradients, and soft shadows
* Smooth hover and focus feedback
* Responsive typography and section spacing
* Mobile-friendly navigation and forms
* Subtle animations without distracting from the content

---

## ✅ Form Validation

The project contains two frontend forms:

1. Admission Enquiry Form
2. Contact Form

Validation includes:

* Required field checking
* Email format validation
* Indian mobile number validation
* Field-specific error messages
* Successful submission states

The forms currently demonstrate frontend behaviour only. They are not connected to a backend service or database.

---

## 📁 Project Structure

```text
excellence-school/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── school images
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Container.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── ScrollToTop.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── SocialIcons.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── MobileMenu.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── TopBar.jsx
│   │   └── sections/
│   │       ├── About.jsx
│   │       ├── Academics.jsx
│   │       ├── AdmissionEnquiry.jsx
│   │       ├── Contact.jsx
│   │       ├── CoreValues.jsx
│   │       ├── FAQ.jsx
│   │       ├── Facilities.jsx
│   │       ├── Gallery.jsx
│   │       ├── Hero.jsx
│   │       ├── Testimonials.jsx
│   │       ├── VisionMission.jsx
│   │       └── WhyChooseUs.jsx
│   ├── data/
│   │   ├── academics.js
│   │   ├── coreValues.js
│   │   ├── facilities.js
│   │   ├── faqs.js
│   │   ├── gallery.js
│   │   ├── navLinks.js
│   │   ├── siteInfo.js
│   │   ├── testimonials.js
│   │   └── whyChooseUs.js
│   ├── hooks/
│   │   ├── useLockBodyScroll.js
│   │   └── useScrollSpy.js
│   ├── utils/
│   │   └── validators.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

Before running the project, install:

* Node.js
* npm
* Git

### Installation

Clone the GitHub repository:

```bash
git clone https://github.com/prajapatiadarsh732-sudo/DETTROIN-INT-Adarsh-Website.git
```

Open the project directory:

```bash
cd DETTROIN-INT-Adarsh-Website
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal. The default Vite development URL is normally:

```text
http://localhost:5173
```

---

## 📜 Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint`    | Checks the source code using Oxlint   |

---

## 📦 Production Build

Run the following command to create a production build:

```bash
npm run build
```

The generated production files will be available inside the `dist` directory.

---

## 🖼️ Image Note

The hero uses local images from `src/assets`. Some About and Gallery images currently use URLs from the school's existing website media library.

For a fully independent production deployment, those remote images can be downloaded, optimized, stored locally in `src/assets`, and then imported into their respective components.

---

## 🌐 Deployment

The project is deployed on Vercel.

### Live Website

https://dettroin-int-adarsh-website.vercel.app/

### Deployment Configuration

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Root Directory: ./
```

The project can also be deployed as a static frontend application on Netlify or GitHub Pages.

---

## ℹ️ Content and Functionality

The redesign preserves the existing school content and frontend behaviour. The project does not include a backend, authentication system, admin dashboard, database, or payment functionality.

---

## 📋 Submission Details

| Detail           | Information                                                           |
| ---------------- | --------------------------------------------------------------------- |
| Full Name        | Adarsh Prajapati                                                      |
| Intern ID        | Not Assigned                                                          |
| Email Address    | [prajapatiadarsh732@gmail.com](mailto:prajapatiadarsh732@gmail.com)   |
| GitHub Username  | [prajapatiadarsh732-sudo](https://github.com/prajapatiadarsh732-sudo) |
| Selected Website | Excellence International School Website                               |
| Live Demo Link   | [View Live Website](https://dettroin-int-adarsh-website.vercel.app/)  |

---

## 👨‍💻 Author

**Adarsh Prajapati**

Frontend / MERN Stack Developer
