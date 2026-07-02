# PropVista — Premium Indian Real Estate Website

A modern, premium, fully responsive real estate frontend for the Indian market. Built with React, Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- **9 pages**: Home, Buy, Rent, Property Details, New Projects, Agents, About, Blog, Contact
- **Premium UI**: Dark blue (#0F4C81) + gold (#D4AF37) theme, glassmorphism, smooth animations
- **Fully responsive**: Desktop, tablet, and mobile layouts
- **Dummy data only**: No backend, auth, database, or API integration

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home with hero, search, featured properties, cities, categories, testimonials, blog |
| `/buy` | Property grid with filters |
| `/rent` | Rental property listings |
| `/properties/[id]` | Property detail page with gallery, specs, amenities, agent contact |
| `/projects` | New project cards with RERA badges |
| `/agents` | Agent profiles |
| `/about` | Company story, team, timeline, statistics |
| `/blog` | Article cards |
| `/contact` | Contact form, office info, FAQ |

## Project Structure

```
src/
├── app/              # Next.js pages
├── components/       # Reusable UI components
├── data/             # Sample property, agent, blog data
└── lib/              # Utility functions
```
