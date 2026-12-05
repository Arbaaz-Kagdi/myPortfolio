# Arbaaz Kagdi Portfolio

A responsive personal portfolio for **Arbaaz Kagdi**, Frontend / Fullstack Developer. The site presents my background, professional experience, technical skills, certificates, featured projects, and contact options in a modern single-page interface.

## Features

- Responsive, mobile-first portfolio layout
- Light, dark, and system theme preferences
- Animated section transitions
- Interactive particle background
- About, education, skills, experience, projects, and contact sections
- Resume and certificate downloads
- Direct links to GitHub, LinkedIn, Instagram, email, and Cal.com
- Featured project cards with source and live-demo links

## Tech Stack

- React 19
- Vite 7
- JavaScript / JSX
- Tailwind CSS 3
- Framer Motion
- Material UI icons
- Lucide React
- tsparticles
- ESLint

## Sections

- **Home** - Introduction and quick navigation
- **About** - Professional summary and education
- **Skills** - Technical skills and certificates
- **Experience** - TCS roles and project responsibilities
- **Project** - Featured portfolio projects
- **Contact** - Email, social profiles, and meeting booking

## Featured Project

### Watowatch (TV Show and Movie Advisor)

TV show and movie discovery app with live search suggestions, genre filters, streaming availability and an in-app trailer player.

- Live demo: https://trailersearch.vercel.app/
- Source code: https://github.com/Arbaaz-Kagdi/tv-show-website
- Stack: React, TypeScript, Tailwind CSS, React Router, Axios, The Movie Database API, Vite

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/Arbaaz-Kagdi/myPortfolio.git
cd myPortfolio
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Vite will print the local URL in the terminal, usually `http://localhost:5173`.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  App.jsx                 # Main application layout
  main.jsx                # React entry point
  assets/                 # Icons and images
  components/
    common/               # Theme provider and toggle
    layout/               # Navbar, footer, section titles, social links
    particle/             # Animated background
  config/
    experience.config.js  # Work experience content
    projects.config.js    # Featured project content
    site.config.js        # Name, title, and social links
  sections/               # Portfolio sections
  styles/                 # Tailwind and custom CSS
public/
  certificates/           # Downloadable certificates
  images/                 # Project images
  resume/                 # Resume PDFs
```

## Content Configuration

Portfolio content is separated into configuration files:

- Update personal details and social links in `src/config/site.config.js`
- Update work experience in `src/config/experience.config.js`
- Update featured projects in `src/config/projects.config.js`
- Update skills and certificates in `src/sections/Skills.jsx`
- Replace resume and certificate files in `public/resume/` and `public/certificates/`

## Deployment

The repository includes a Vercel configuration (`vercel.json`) for building with Vite and serving the generated `dist` directory.

```bash
npm run build
```

Deploy the project through Vercel or another static-hosting provider that supports SPA fallback routing.
