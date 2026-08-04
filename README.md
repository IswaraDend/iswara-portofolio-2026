# Iswara Dendy Arta — Portfolio

Personal portfolio site for **Iswara Dendy Arta**, a backend engineer (Go, C# .NET, Laravel) who also ships full-stack work. Built as a single-page site with a dark, terminal-inspired UI on a warm editorial "magazine" background — sections for about, skills, work experience, education, and selected projects, plus a contact block.

**Live sections:** hero (terminal window masthead), about, skills, experience timeline, highlights, education, projects, contact.

## Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for dev/build tooling
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for scroll-reveal and entrance animations

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content

All personal content (profile info, skills, experience, education, projects) lives in [`src/content.ts`](src/content.ts) — edit that file to update what's shown on the site without touching component code.
