# CRED Clone

A frontend clone of the CRED website built with React. Made this as a practice project to get better at component structure, CSS animations, and building premium-looking UIs from scratch.

## Preview

![CRED Clone Preview](public/page1.png)

## What's inside

8 sections — Navbar, Hero, Stats, Features, About, Testimonials, Security, Footer — each with its own component and CSS file.

No UI libraries or frameworks for styling. Everything is plain CSS with custom properties for the design tokens (colors, shadows, fonts).

Animations are done two ways:
- Hero section uses CSS `@keyframes` since it loads immediately
- Every other section uses `IntersectionObserver` to fade in when scrolled to
- Stats numbers count up from 0 when they come into view

## Stack

- React 19
- Vite
- Plain CSS (one file per component)
- react-icons for the icons
- Google Fonts — Inter + Playfair Display

## Running it

```bash
npm install
npm run dev
```

Opens at `localhost:5173`.

## Folder structure

```
src/
  components/    one JSX file per section
  styles/        one CSS file per component
  hooks/         useScrollReveal, useCounter, useActiveSection
  pages/
    Home.jsx     puts all sections together
```

## What I learned

- How to set up a consistent design system using CSS variables
- IntersectionObserver for scroll animations without any library
- The NeoPOP button effect (offset box-shadow + translate on hover)
- Mixing serif and sans-serif fonts to get that editorial feel
- Mobile hamburger menu with pure CSS transitions

## Author

**SRI VIKAS S R** — [github.com/Skywalker003](https://github.com/Skywalker003)
