export const profile = {
  name: 'Iswara Dendy Arta',
  handle: 'iswara',
  role: 'Backend Engineer & Full-stack Builder',
  tagline:
    'Engineering discipline, creative execution — ~4 years shipping systems built to scale.',
  location: 'Jakarta, Indonesia',
  email: 'iswaradend@gmail.com',
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
  },
}

export const aboutLead = `Backend-first, but I rarely stop at the API.`

export const about = `Nearly 4 years architecting backend systems that hold up under real load — high-concurrency
services in Go, secure APIs in C# .NET and Laravel, real-time pipelines wired through Redis, WebSockets, and Kafka.
That's the day job. Outside of it, I take projects end-to-end: React and Next.js dashboards, a Vue app, live
charting UIs — because a well-designed API means little if nobody can see the data it produces. I like owning
a problem from schema to screen.`

export const aboutSpecs: { label: string; value: string }[] = [
  { label: 'focus', value: 'Backend engineering — Go, C# .NET, Laravel' },
  { label: 'also_ships', value: 'Full-stack — React, Next.js, Vue' },
  { label: 'currently', value: 'Backend Engineer @ PT. Qonex Indonesia Solusi' },
  { label: 'based_in', value: profile.location },
]

export const skills: { category: string; items: string[] }[] = [
  { category: 'languages', items: ['golang', 'c#', 'typescript', 'php'] },
  { category: 'frameworks', items: ['.net core', 'laravel', 'bun', 'gorm'] },
  { category: 'databases', items: ['mysql', 'postgresql', 'sql server'] },
  { category: 'infra & messaging', items: ['docker', 'jenkins', 'redis', 'rabbitmq', 'apache kafka', 'pusher'] },
  { category: 'cloud & servers', items: ['aws', 'gcp', 'hostinger'] },
  {
    category: 'concepts',
    items: ['api design', 'microservices', 'distributed systems', 'performance optimization'],
  },
]

export type Highlight = {
  title: string
  description: string
  tags: string[]
}

export const highlights: Highlight[] = [
  {
    title: 'Real-time Systems',
    description:
      'Integrated Redis, WebSockets, and Pusher to power real-time features and faster data access across production services.',
    tags: ['redis', 'websockets', 'pusher'],
  },
  {
    title: 'High-Concurrency Backend',
    description:
      'Built reliable, high-throughput services in Golang using goroutines and Gorm for enterprise-scale workloads.',
    tags: ['golang', 'goroutines', 'gorm'],
  },
  {
    title: 'Secure Auth & Event-driven Logic',
    description:
      'Implemented authentication with Laravel Sanctum and event-driven application logic using Observers.',
    tags: ['laravel', 'sanctum', 'observers'],
  },
  {
    title: 'CI/CD & Cloud Infrastructure',
    description:
      'Streamlined deployments with Docker and Jenkins, and managed asset storage on Google Cloud Storage.',
    tags: ['docker', 'jenkins', 'gcs'],
  },
  {
    title: 'Database Performance Tuning',
    description:
      'Optimized MySQL, PostgreSQL, and SQL Server queries to improve scalability and responsiveness at scale.',
    tags: ['mysql', 'postgresql', 'sql-server'],
  },
  {
    title: 'Enterprise APIs — BPJS Kesehatan',
    description:
      'Built and maintained backend APIs on .NET/C# for a national healthcare system, resolving security and performance issues at scale.',
    tags: ['c#', '.net', 'sql-server'],
  },
]

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  bullets: string[]
}

export const experience: Experience[] = [
  {
    role: 'Backend Engineer',
    company: 'PT. Qonex Indonesia Solusi',
    location: 'Jakarta, Indonesia',
    period: 'Nov 2023 — Present',
    current: true,
    bullets: [
      'Architect backend features and services using Laravel, Golang, and Bun (TypeScript).',
      'Implement secure authentication with Laravel Sanctum and event-driven logic using Observers.',
      'Build high-concurrency services with Golang, leveraging Goroutines and Gorm.',
      'Integrate Redis, WebSockets, and Pusher for real-time application behavior.',
      'Manage asset storage with GCS and support CI/CD workflows using Docker and Jenkins.',
      'Optimize MySQL and PostgreSQL queries to improve scalability and responsiveness.',
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'BPJS Kesehatan',
    location: 'Jakarta, Indonesia',
    period: 'Mar 2023 — Oct 2023',
    bullets: [
      'Developed and maintained backend APIs using the C# .NET framework.',
      'Optimized large-scale data processing and query performance in Microsoft SQL Server.',
      'Collaborated with cross-functional teams to deliver stable, high-quality backend solutions.',
      'Resolved security vulnerabilities and performance bottlenecks across .NET-based services.',
    ],
  },
]

export const education: { degree: string; school: string; period: string }[] = [
  { degree: 'Bachelor of Computer Science', school: 'Binus University', period: '2024 — Present' },
  { degree: 'Technology Computer', school: 'Telkom University', period: '2016 — 2020' },
]

export type Project = {
  title: string
  description: string
  tags: string[]
  type: 'full-stack' | 'frontend' | 'backend'
}

export const projects: Project[] = [
  {
    title: 'Signal — Real-time Crypto Dashboard',
    description:
      'A polyglot microservice system that streams live BTC/USDT trades from Binance through a Go + Redis + WebSocket backend, computes RSI/MACD indicators with a Python FastAPI service, and visualizes everything on a React charting dashboard.',
    tags: ['go', 'python', 'fastapi', 'react', 'websocket', 'redis'],
    type: 'full-stack',
  },
  {
    title: 'Stockpulse — Stock Management System',
    description:
      'A role-based (Super Admin / Admin / Member) inventory and warehouse management platform, with a Go (Gin + GORM) API, a Python analytics/reporting service, and a React + TypeScript dashboard on PostgreSQL.',
    tags: ['go', 'python', 'react', 'typescript', 'postgresql'],
    type: 'full-stack',
  },
  {
    title: 'Geo Presence — Attendance Dashboard',
    description:
      'A geofencing-based attendance system with a Go (Gin + GORM + JWT) API and a React dashboard where admins and students track attendance percentage, class schedules, and history.',
    tags: ['go', 'gin', 'jwt', 'react', 'postgresql'],
    type: 'full-stack',
  },
  {
    title: 'Pinvest — Investment Platform',
    description:
      'A data-rich Next.js front end for an investment platform — live market charts with TradingView widgets and Chart.js, React Query data-fetching, and form validation with react-hook-form + zod.',
    tags: ['next.js', 'react', 'chart.js', 'tradingview', 'react-query'],
    type: 'frontend',
  },
  {
    title: 'Pinvest — Member & Admin Dashboard',
    description:
      'A Laravel + Sanctum admin dashboard for the Pinvest platform, handling role permissions, ad management, and third-party integrations including Google Calendar OAuth and AWS S3.',
    tags: ['laravel', 'sanctum', 'aws-s3', 'oauth'],
    type: 'full-stack',
  },
  {
    title: 'Tukel — Content Manager & Shuffle',
    description:
      'A Vue 3 + Pinia app backed by Firebase, for managing lists of content with CSV import (PapaParse) and a randomizer/shuffle page for quickly picking an entry.',
    tags: ['vue', 'pinia', 'firebase'],
    type: 'frontend',
  },
  {
    title: 'IoT Lamp Control',
    description:
      'A backend API for smart-lamp control: JWT-based auth, a desired/reported device-state pattern for physical device polling, and Xendit QRIS payment integration for billing.',
    tags: ['go', 'postgresql', 'iot', 'xendit'],
    type: 'backend',
  },
  {
    title: 'Doctor Beans',
    description: 'A coffee-shop brand landing page built with React and Framer Motion animations.',
    tags: ['react', 'vite', 'framer-motion'],
    type: 'frontend',
  },
  {
    title: 'SinggalangKSB',
    description:
      'A gold/jewelry buy-sell business site with sections on certified gold, daily pricing, and a WhatsApp-based ordering flow.',
    tags: ['react', 'vite', 'framer-motion'],
    type: 'frontend',
  },
]
