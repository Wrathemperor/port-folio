# Anvay Khandagale — Systems & Compiler Engineer Portfolio

A sleek, responsive, and animated portfolio website for **Anvay Khandagale**, built with **React 18, TypeScript, Vite, Tailwind CSS v3, and Framer Motion v12**.

---

## 🚀 Quick Start

### 1. Development Server
Run the local dev server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 2. Production Build
Build for production:
```bash
npm run build
```
The optimized production bundle will be output to the `dist/` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 🔗 Where to Fill in Your Hyperlinks

As requested, all links are pre-configured with safe placeholder `#` attributes and comments so you can easily drop in your real URLs:

1. **Resume Link**:
   - `src/sections/HeroSection.tsx` (Line 72)
   - `src/sections/ContactSection.tsx` (Line 158)
   *(Replace `href="#"` with your resume PDF link or `/resume.pdf` after dropping it into the `public/` folder)*

2. **Project Demo & GitHub Links**:
   - `src/sections/ProjectsSection.tsx`:
     - **CodeXRay**: `liveUrl` and `githubUrl` inside the `projects` array
     - **Superdesign**: `liveUrl` and `githubUrl` inside the `projects` array
     - **IntelliTraffic**: `liveUrl` and `githubUrl` inside the `projects` array
     - **Kinetic Armor**: `liveUrl` and `githubUrl` inside the `projects` array

---

## 🎨 Architectural Structure

```
src/
├── components/
│   ├── AnimatedText.tsx     # Scroll-driven character opacity reveal
│   ├── ContactButton.tsx    # Vibrant gradient pill button with inset glow
│   ├── FadeIn.tsx           # Framer Motion whileInView wrapper
│   ├── Magnet.tsx           # Physics-based cursor tracking hover effect
│   └── ProjectLinkButton.tsx # Ghost pill button with link placeholder handling
├── sections/
│   ├── HeroSection.tsx      # Display typography, magnetic compiler badge, navbar
│   ├── MarqueeSection.tsx   # Dual-row scroll velocity-linked marquee
│   ├── AboutSection.tsx     # Philosophy, floating architecture nodes, education & CGPA
│   ├── ServicesSection.tsx  # 5 technical capability rows with clean high-contrast style
│   ├── ProjectsSection.tsx  # Sticky stacking cards with live code preview & metrics
│   └── ContactSection.tsx   # Direct email, copy-to-clipboard, socials & footer
├── App.tsx                  # Main layout container
├── index.css                # Global Tailwind directives & custom metallic gradients
└── main.tsx                 # React DOM root entry
```
