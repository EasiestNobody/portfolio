# 🌐 Clark Derick Tablac — Personal Portfolio

<div align="center">

  <p>A fast, modern, and accessible personal portfolio website built from scratch with Vanilla HTML, CSS, and JavaScript.</p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/XAMPP-FB7A24?style=for-the-badge&logo=xampp&logoColor=white" alt="XAMPP" />
  </p>

</div>

---

## 📑 Table of Contents

- [✨ Key Features](#-key-features)
- [🛠️ Technologies Used](#️-technologies-used)
- [⌨️ Keyboard Shortcuts & Accessibility](#️-keyboard-shortcuts--accessibility)
- [📂 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [📬 Contact & Connect](#-contact--connect)

---

## ✨ Key Features

### 🌓 1. Dual-Theme Support (Dark / Light Mode)
- Custom CSS design tokens with smooth color transitions.
- Automatic preference persistence via `localStorage`.
- Full keyboard accessible toggle button.

### 💬 2. Interactive Knowledge Chatbot Widget
- Built-in floating assistant that answers visitor questions about background, technical skills, capstone projects, goals, and freelance services.
- Real-time timestamp rendering and simulated conversational typing delay.

### 🎴 3. 3D Card Parallax & Micro-Animations
- Dynamic 3D tilt effects on project cards and gallery items calculated from cursor coordinates.
- Staggered entrance animations powered by high-performance `IntersectionObserver`.
- Smooth tag elevations and interactive micro-interactions.

### 🖼️ 4. Image Lightbox Modal
- Click-to-view high-resolution lightbox for profile and gallery photos.
- Smooth backdrop blur with click-outside and escape-key dismissal.

### 📂 5. Expandable Projects Showcase
- Toggle between highlighted projects and extended archives with smooth auto-scroll to viewports.

---

## 🛠️ Technologies Used

| Category | Technology / Tool | Description |
| :--- | :--- | :--- |
| **Markup** | **HTML5** | Semantic, accessible structure with OpenGraph meta tags |
| **Styling** | **Vanilla CSS3** | Modular design architecture (`variables`, `layout`, `components`, `responsive`) |
| **Typography** | **Google Fonts (Inter)** | Clean, modern sans-serif typography |
| **Logic** | **Vanilla JavaScript (ES6+)** | Pure JavaScript with zero external runtime dependencies |
| **APIs** | **IntersectionObserver API** | Scroll-driven reveals and viewport performance optimization |
| **Storage** | **Web Storage API** | Client-side theme preference storage (`localStorage`) |
| **Hosting & Dev** | **XAMPP / Apache / Cloudflare** | Local development environment with Cloudflare tunnel support |

---

## ⌨️ Keyboard Shortcuts & Accessibility

This portfolio is built with accessibility and keyboard navigation in mind:

| Key / Shortcut | Context | Action |
| :--- | :--- | :--- |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | Focused on **Theme Toggle** | Switches between Dark and Light mode |
| <kbd>Enter</kbd> | Inside **Chatbot Input** | Sends message to the interactive bot |
| <kbd>Escape</kbd> | Global / Modal Open | Closes active **Chatbot Panel** or **Image Lightbox** |
| <kbd>Tab</kbd> / <kbd>Shift</kbd> + <kbd>Tab</kbd> | Global | Cycles focus through all interactive elements |

---

## 📂 Project Structure

```text
portfolio_WEB/
├── 📁 assets/               # Profile photos, gallery images, and PDF resume
├── 📁 css/                  # Modular Vanilla CSS stylesheets
│   ├── reset.css            # Standardized cross-browser box model reset
│   ├── variables.css        # Color tokens, typography, and theme definitions
│   ├── base.css             # Global typography and base elements
│   ├── layout.css           # Grid wrappers and layout system
│   ├── components.css       # Buttons, cards, pills, lightbox, and chatbot styles
│   ├── sections.css         # Page section styling (about, timeline, skills)
│   ├── animations.css       # Keyframes, fade-ins, and stagger classes
│   └── responsive.css       # Mobile, tablet, and widescreen media queries
├── 📁 js/                   # Pure JavaScript modules
│   ├── theme.js             # Theme switcher and localStorage logic
│   ├── animations.js        # IntersectionObserver scroll animations
│   ├── chatbot.js           # Chatbot logic and response knowledge engine
│   ├── main.js              # 3D parallax tilt, gallery lightbox, and expansion
│   └── config.js            # Environment URLs and Cloudflare bridge config
├── 📁 scripts/              # Helper automation scripts (PowerShell)
├── index.html               # Main single-page portfolio document
└── README.md                # Project documentation
