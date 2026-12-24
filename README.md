# SHANKARI – Personal Portfolio

A futuristic, interactive personal developer portfolio for **Shankari M**, designed around a cohesive **Jet Black (`#050505`)**, **Royal Amethyst (`#3B0A6B`)**, and **Electric Cyan (`#00E5FF`)** theme.

![React](https://img.shields.io/badge/React-18.3.1-00E5FF?style=for-the-badge&logo=react&logoColor=050505)
![Vite](https://img.shields.io/badge/Vite-6.0.7-3B0A6B?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-00E5FF?style=for-the-badge&logo=tailwindcss&logoColor=050505)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.15.0-3B0A6B?style=for-the-badge&logo=framer&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.12.5-00E5FF?style=for-the-badge&logo=greensock&logoColor=050505)
![Three.js](https://img.shields.io/badge/Three.js-0.170.0-3B0A6B?style=for-the-badge&logo=three.js&logoColor=white)

> **Live Portfolio:** `[Add deployed Netlify URL here after deployment]`

---

## 👋 About Me

Hi, I'm **Shankari**, a **B.Tech Artificial Intelligence and Data Science** student at **DMI College**. I'm passionate about:

- 🤖 **AI-Assisted Web Development** — building modern, responsive websites with AI-powered tools
- 🎨 **UI/UX Design** — crafting intuitive, clean, and user-friendly interfaces
- ✨ **Creative Designing** — exploring visual aesthetics, branding, and digital design
- 📊 **Data Analysis** — exploring, cleaning, and visualizing data to uncover insights

---

## ✨ Key Features

- **Glassmorphism Floating Navigation Bar** — responsive desktop/mobile menu, active-section scroll-spy highlighting, custom glowing **S** brand logo, and direct **Download Resume** button (`/Shankari_M_Resume.docx`).
- **Interactive WebGL Background & Fluid Tubes** — Three.js animated dotted wave terrain on Home plus subtle, thin Royal Amethyst & Electric Cyan background fluid tubes behind content (`pointer-events: none`).
- **Feathered Aura Cursor** — smooth radial cyan-and-amethyst glowing cursor on desktop (automatically disabled on touch devices and respects `prefers-reduced-motion`).
- **Repeatable Directional Scroll Animations** — position-based left, right, and center reveals powered by GSAP `ScrollTrigger`.
- **Overlapping Stacked Project Cards** — click anywhere on a card to smoothly expand/collapse it upward from its original position, with continuous gentle floating motion and uncropped `object-contain` screenshot previews.
- **Hanging Glassmorphism Contact Card** — single centered ID-card–style contact form hanging from a vertical rope with a scroll-triggered drop, subtle bounce, continuous gentle swing (paused automatically while typing), and **Netlify Forms** integration (`portfolio-contact`).
- **Custom Transparent Favicons** — matching `favicon.svg`, `favicon.ico`, `favicon-32x32.png`, and `apple-touch-icon.png`.

---

## 🧭 Portfolio Sections

| Section | Status | Highlights |
| :--- | :--- | :--- |
| **Home** | ✅ Completed | Portrait, unified glossy gradient **SHANKARI** wordmark, angled 3D laptop stage, CTAs (`Explore My Work`, `Download Resume`), and 4 highlight cards |
| **About** | ✅ Completed | Stationary full-section seated portrait backdrop, Education card, *What I Love Doing*, and *My Approach* |
| **Skills** | ✅ Completed | 5 categorized glassmorphism skill cards & *My Creative Toolkit* row |
| **Projects** | ✅ Completed | 4 overlapping stacked click-to-expand project cards with real screenshots & links |
| **Certificates** | 🚧 Under Development | Coming soon |
| **Contact** | ✅ Completed | Compact hanging card with Netlify Forms submission, validation, loading state, and Email/GitHub links |

---

## 🚀 Featured Projects

### 01. Credit Card Fraud Detection
- **Category:** Data Analytics | Internship Project · **Status:** Completed
- **Description:** Analyzed credit card transaction data to identify fraudulent transactions, explore transaction patterns, and visualize insights using Python.
- **Tech Stack:** Python, Pandas, Matplotlib
- **Links:** [GitHub Repository](https://github.com/shankarim005-spec/credit-card-fraud-detection)

### 02. CrowdWay
- **Status:** Work in Progress
- **Description:** A bus crowd prediction and live bus tracking concept designed to help commuters identify less crowded buses for a better travel experience.
- **Tech Stack:** React, Node.js
- **Links:** [GitHub Repository](https://github.com/shankarim005-spec/crowdway-go-together)

### 03. RK Women's Hostel
- **Status:** Completed
- **Description:** A responsive website for a women's PG / hostel in Poonamallee with room details, food menu, facilities, gallery and contact information.
- **Tech Stack:** React, Tailwind CSS, Supabase
- **Links:** [Live Demo](https://rk-womens-hostel.netlify.app) · [GitHub Repository](https://github.com/shankarim005-spec/RK-Womens-Hostel)

### 04. AgriRescue
- **Status:** Completed
- **Description:** An emergency agricultural resource matching system that helps farmers find tractors, harvesters, water pumps, transport and storage based on location and urgency.
- **Tech Stack:** React, Tailwind CSS
- **Links:** [Live Demo](https://agriresq.netlify.app) · [GitHub Repository](https://github.com/shankarim005-spec/AgriRescue)

---

## 🛠️ Tech Stack

Built using the dependencies configured in `package.json`:

- **Frontend:** React (`18.3.1`), React DOM (`18.3.1`)
- **Build Tool:** Vite (`6.0.7`)
- **Styling:** Tailwind CSS (`3.4.17`), PostCSS (`8.4.49`), Autoprefixer (`10.4.20`)
- **Animations & 3D:** Framer Motion (`11.15.0`), GSAP (`3.12.5` with `ScrollTrigger`), Three.js (`0.170.0`)
- **Icons:** Lucide React (`0.469.0`) & custom SVG brand icons
- **Forms & Hosting Ready:** Netlify Forms (`portfolio-contact`)

---

## 📂 Project Structure

```text
├── public/
│   ├── images/
│   │   ├── projects/
│   │   │   ├── agrirescue.webp
│   │   │   ├── credit-card-fraud-detection.png
│   │   │   ├── crowdway.webp
│   │   │   └── rk-womens-hostel.webp
│   │   ├── about-seated.jpg
│   │   └── home-portrait.jpg
│   ├── Shankari_M_Resume.docx
│   ├── apple-touch-icon.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AboutPage.jsx
│   │   ├── BackgroundScene.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── ContactPage.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── FluidTubesCursor.jsx
│   │   ├── HeroIntro.jsx
│   │   ├── HighlightCards.jsx
│   │   ├── LaptopStage.jsx
│   │   ├── LeftPortraitCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── SkillIcons.jsx
│   │   └── SkillsPage.jsx
│   ├── hooks/
│   │   └── useDirectionalScrollReveal.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## ⚙️ Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (recommended LTS version)
- npm

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/shankarim005-spec/<your-portfolio-repo>.git

# 2. Navigate into the project directory
cd "My portfolio"

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 📬 Contact & Links

- **GitHub:** [github.com/shankarim005-spec](https://github.com/shankarim005-spec)
- **Email:** [shankari.m005@gmail.com](mailto:shankari.m005@gmail.com)
- **Repository:** `https://github.com/shankarim005-spec/<your-portfolio-repo>` *(update with your repository URL after pushing)*

---

<p align="center">
  Designed &amp; built with creativity and code by <strong>Shankari M</strong>.
</p>
