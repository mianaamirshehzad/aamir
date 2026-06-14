# Aamir Shehzad - Portfolio Website

A premium, production-ready, minimalist black-and-white portfolio website designed for Aamir Shehzad, a React Native Engineer. Inspired by modern developer aesthetics (Vercel, Linear).

## Tech Stack

* **Core:** React 19, TypeScript, Vite
* **Styling:** Tailwind CSS v4 (Class-based dark/light theme)
* **Animations:** Framer Motion (Subtle entrance & scroll reveal animations)
* **Icons:** React Icons (Fi / Fa collections)
* **CI/CD & Deployment:** GitHub Actions, GitHub Pages support

---

## Features

- 🌓 **Theme Toggle:** Minimalist sun/moon theme selector with local storage persistence and system preference fallback.
- 🎯 **Scroll Highlight:** Sticky navbar that highlights the currently active page section using `IntersectionObserver`.
- ⚡ **From Prototype to Production:** Visually distinct value block showing refactoring capabilities.
- 📬 **Formspree Integration:** Interactive, asynchronous form submission using native Fetch API to prevent redirects.
- 📱 **Mobile First:** Responsive layouts that degrade gracefully on smaller viewports.
- 🔍 **SEO Optimized:** Complete header setup, descriptive Open Graph tags, viewport optimization, and Google Font configurations.

---

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (LTS version recommended).

### Installation

1. Install npm dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173` (or the port specified in terminal).

---

## Customization Guide

### 1. Modifying Profile Picture
- Place your headshot in the `public/` directory.
- Name it **`profile.jpg`**.
- The website automatically resolves and loads this file without code modifications. If the file is missing, it displays a neat, typography-driven initials monogram avatar (`AS`) as a fallback.

### 2. Updating Personal Data
To customize project list or skills categories, modify the data files:
- **Projects:** [src/data/projects.ts](file:///src/data/projects.ts)
- **Skills:** [src/data/skills.ts](file:///src/data/skills.ts)

### 3. Activating Contact Form
By default, the contact form uses a placeholder Formspree endpoint. To receive inquiries:
1. Register for a free account at [Formspree](https://formspree.io/).
2. Create a new form project and obtain your unique endpoint ID.
3. Open [src/sections/Contact.tsx](file:///src/sections/Contact.tsx).
4. Update the `FORMSPREE_ENDPOINT` constant at the top of the file:
   ```typescript
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_ENDPOINT_HERE';
   ```

---

## GitHub Pages Deployment

We support two ways to deploy this portfolio website to GitHub Pages:

### Method A: Automated Deployment (GitHub Actions) - *Recommended*

The project includes a pre-configured workflow at `.github/workflows/deploy.yml` which builds and deploys your site on every push to the `main` branch.

1. Create a GitHub repository and push your project code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/mianaamirshehzad/portfolio.git
   git push -u origin main
   ```
2. Navigate to your repository settings on GitHub:
   - Go to **Settings > Actions > General**.
   - Under **Workflow permissions**, select **Read and write permissions** (required to allow the workflow to create/update the `gh-pages` deployment branch).
   - Click **Save**.
3. Once the workflow completes, go to **Settings > Pages** and ensure the build source is set to deploy from the `gh-pages` branch.

### Method B: Manual Command Line Deployment

If you prefer to trigger deployment from your command line:

1. Add a deploy script to your `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
2. Run the deployment script:
   ```bash
   npm run deploy
   ```

### Vite Base Path Configuration

In [vite.config.ts](file:///vite.config.ts), we use a relative base path (`base: "./"`). This ensures the website assets resolve correctly whether deployed at the root domain (`https://mianaamirshehzad.github.io/`) or inside a repository subdirectory (`https://mianaamirshehzad.github.io/portfolio/`).
