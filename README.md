# Shaurya Pandey — Developer Portfolio

A responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript, featuring a Three.js 3D wireframe/particle background, glassmorphism cards, interactive 3D card tilt, project category filtering, and scroll-triggered animations.

## Project Structure

```text
portfolio/
├── index.html                    # Main page markup and all portfolio sections
├── style.css                     # Theme variables, glassmorphism UI, layout, and responsive styles
├── script.js                     # Three.js 3D scene, animations, filters, and UI interactions
├── README.md                     # Documentation of the repository and file structure
├── images/                       # Visual assets used across Hero, About, and Projects
│   ├── SPlogo.jpg                # Hero avatar / SP monogram logo
│   ├── profilephoto.jpeg         # About section portrait photo
│   ├── vloxai.jpg                # Project 1 thumbnail (VloxAI)
│   ├── Intervu.jpeg              # Project 2 thumbnail (Interview AI)
│   ├── hotel.jpeg                # Project 3 thumbnail (Hotel Management System)
│   ├── jobapp.jpeg               # Project 4 thumbnail (Job Application Portal)
│   ├── finance.jpeg              # Project 5 thumbnail (React-finance-UI)
│   ├── portfo.jpeg               # Project 6 thumbnail (Developer Portfolio)
│   └── eventmange.jpeg           # Project 7 thumbnail (Event Management system)
├── certificates/                 # Certificate files linked from the Certifications section
│   ├── qskill-backend-certificate.pdf        # QSkill Back-End Development internship certificate
│   ├── syntecxhub-datascience-certificate.pdf # SyntecxHub Data Science internship certificate
│   ├── micro1-ai-interview-certificate.jpg   # micro1 AI Interview certification
│   └── uipath-ai-agents-certificate.png      # GeeksforGeeks & UiPath AI Agents workshop certificate
└── resume/
    └── SHAURYA_PANDEY1.pdf       # Downloadable PDF resume linked in the Resume section
```

---

## File Breakdown

### 1. `index.html`
Contains the semantic document structure, external CDN imports, and all portfolio sections in order:

- **Head & Global Background**: Meta tags, Google Fonts (`Inter`), Font Awesome `6.7.1`, Three.js `r128`, `#canvas-3d`, `.bg-animation`, and `#cursor-glow`.
- **Header (`header > .navbar`)**: Fixed glassmorphic navigation bar with CSS checkbox mobile menu toggle (`#menu-toggle`) and section links (`#home`, `#about`, `#skills`, `#certifications`, `#projects`, `#contact`).
- **Hero (`#home.hero`)**: Introduction, animated role headline (`<h2>`), summary, CTA buttons, social links (GitHub, LeetCode, LinkedIn, Instagram, Email), avatar card (`images/SPlogo.jpg`), and floating tech badges (`Java`, `MERN`, `React`, `JavaScript`).
- **About (`#about.about`)**: Biography, quick-info cards (Name, Degree, Location, Email), and profile photo (`images/profilephoto.jpeg`).
- **Skills (`#skills.skills`)**: Three-column skill grid (`Frontend`, `Backend & Cloud`, `Data Science`) with percentage progress bars.
- **Education (`#education.education`)**: Vertical timeline covering B.Tech CSE (Data Science), 12th, and 10th.
- **Experience (`#experience.experience`)**: Cards detailing roles at SyntecxHub (Data Science Intern), GirlScript Summer of Code (GSSoC 2026), and QSkill (Backend Developer Intern).
- **Certifications (`#certifications.certifications`)**: Grid of awards, internship certifications, workshops, and project presentations.
- **Statistics (`.stats`)**: Animated counter boxes (`10+` Projects, `3+` Certifications, `2` Internships, `2027` Graduation).
- **Projects (`#projects.projects`)**: Category filter buttons (`All Projects`, `Full Stack`, `Web Dev`, `AI & Data`) and `.projects-grid` containing 7 `<article class="project-card">` cards with thumbnails, descriptions, `.tech-stack` pills, and GitHub/Demo links.
- **Resume (`#resume.resume`)**: Card with a direct download link to `resume/SHAURYA_PANDEY1.pdf`.
- **Contact (`#contact.contact`)**: Contact details, social icon links, and an interactive message form.
- **Footer (`footer`) & Utilities**: Footer tagline, social links, dynamic copyright year, `.scroll-top` button, and `#toast-container`.

---

### 2. `style.css`
Organizes styling into modular blocks:

- **Theme & Base**: `:root` CSS custom properties (`--primary`, `--secondary`, `--accent`, `--bg`, `--card`, `--border`, `--transition`), reset rules, and custom scrollbar styling.
- **3D & Ambient Layers**: Fixed full-viewport `#canvas-3d`, animated gradient blobs (`.bg-animation`), and mouse-following `.cursor-glow`.
- **Shared Card System**: Glassmorphism base styles (backdrop blur, borders, shadows, `preserve-3d`) and `--mouse-x` / `--mouse-y` radial hover spotlight shared across `.project-card`, `.skill-card`, `.timeline-content`, `.experience-card`, `.certificate-card`, `.stat-box`, `.contact-info`, `.contact-form`, and `.resume-card`.
- **Section Layouts**: Dedicated grid/flex layouts for `.hero`, `.about-container`, `.skills-container`, `.timeline`, `.experience-card`, `.certificate-grid`, `.stats`, `.projects-grid`, `.resume-container`, `.contact-container`, and `footer`.
- **Equal-Height Project Cards**: `.projects-grid` uses `repeat(auto-fill, minmax(min(340px, 100%), 1fr))` with `align-items: stretch`; `.project-card` and `.project-content` use column flexbox with `margin-top: auto` on `.tech-stack` to align badges and `.project-buttons` across cards.
- **Responsive Breakpoints**: Media queries at `max-width: 992px` (tablet), `max-width: 768px` (mobile navigation & stacked layouts), and `max-width: 480px` (compact typography and card padding).

---

### 3. `script.js`
Handles interactive behavior across 14 sections initialized on `DOMContentLoaded`:

1. **Typing Effect (`typeEffect`)**: Cycles role titles in `.hero h2`.
2. **Navbar Scroll Effect**: Darkens header background and adds shadow after scrolling past `60px`.
3. **Three.js 3D Background (`init3DScene`)**: Renders 1,200 starfield particles plus wireframe `Dodecahedron`, `TorusKnot`, `Icosahedron`, and `Octahedron` meshes that react to mouse movement and scroll.
4. **3D Card Tilt & Spotlight (`initCardTilt`)**: Tracks pointer coordinates per card to update `--mouse-x`/`--mouse-y` and apply `perspective(1000px) rotateX(...) rotateY(...)` tilt.
5. **Glowing Cursor Follower (`initCursorGlow`)**: Smoothly interpolates `#cursor-glow` toward the cursor position.
6. **Project Category Filters (`initProjectFilters`)**: Filters `.project-card` items by `data-category` with scale/opacity transitions and pending-timer cancellation.
7. **Animated Stats Counter (`initStatsCounter`)**: Uses `IntersectionObserver` to count `.stat-box h2` numbers up when scrolled into view.
8. **Staggered Scroll Reveal (`initScrollReveal`)**: Uses `IntersectionObserver` to toggle `.reveal.visible` on cards and timeline items.
9. **Active Nav Link (`initActiveNav`)**: Highlights the nav link matching the current scroll section.
10. **Mobile Menu (`initMobileMenu`)**: Unchecks `#menu-toggle` when a nav link is clicked.
11. **Scroll To Top (`initScrollTop`)**: Shows `.scroll-top` after scrolling `500px`.
12. **Toast & Contact Form (`showToast`, `initContactForm`)**: Simulates form submission and displays a dismissible toast notification.
13. **Footer Year**: Dynamically sets the current year in `.copyright`.
14. **Initialization**: Runs all setup functions on `DOMContentLoaded`.

---

## External Dependencies

Loaded via CDN in `index.html` (no build step or package manager required):

- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)
- [Font Awesome 6.7.1](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.1/css/all.min.css)
- [Three.js r128](https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js)

## Running Locally

Open `index.html` directly in a browser, or serve the folder with any static file server (for example, `npx serve .` or VS Code Live Server).
