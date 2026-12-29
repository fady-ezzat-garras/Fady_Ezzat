# Fady Ezzat — Portfolio

Personal portfolio for Fady Ezzat, a Full-Stack Software Engineer based in Assiut, Egypt.

**Live site:** [https://fady-ezzat.vercel.app/](https://fady-ezzat.vercel.app/)

## Features

- Public sections for hero, about, experience, projects, skills, and contact
- Light and dark theme toggle, with the preference stored in the browser
- Admin dashboard to manage profile, gallery images, CV, experience, projects, and skills
- Visitor analytics, including visit counts, approximate location, and time spent on each section
- Chat widget so visitors can message the site owner, with replies handled in the admin inbox
- CV download from the hero section

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- TypeScript
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Framer Motion](https://www.framer.com/motion/)
- [Supabase](https://supabase.com/) (Postgres, Auth, and Storage)

## Getting started

### Prerequisites

- Node.js 20 or later
- npm
- A Supabase project with Auth enabled

### Install

```bash
git clone https://github.com/fady-ezzat-garras/fady-ezzat-portfolio.git
cd fady-ezzat-portfolio
npm install
```

### Environment variables

Copy the example file and fill in values from your Supabase project (**Project Settings → API**):

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon / publishable key used by the browser and middleware |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key used for admin reads, writes, visits, and chat |

Restart the dev server after changing environment variables.

Without these variables, the public site still renders from the static portfolio data in `src/data/portfolio.ts`. Admin, visitor tracking, and chat require Supabase.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Seed content

After the environment variables are set, load the default profile, experience, projects, and skills:

```bash
curl http://localhost:3000/api/seed
```

Then sign in at [http://localhost:3000/admin/login](http://localhost:3000/admin/login) with a Supabase Auth user and update content from the dashboard.

### Production build

```bash
npm run build
npm start
```

## Project structure

```text
src/app/                 App Router pages, admin routes, and API handlers
src/components/          Public site UI, theme toggle, and chat widget
src/components/admin/    Admin dashboard forms and tables
src/data/portfolio.ts    Static fallback content and CV path
src/lib/                 Supabase clients, portfolio loading, visits, and chat
public/                  Profile photo, CV PDF, project screenshots, and static assets
```

## Author

**Fady Ezzat**  
Full-Stack Software Engineer  
Assiut, Egypt

- LinkedIn: [linkedin.com/in/fady-ezzat-garras](https://www.linkedin.com/in/fady-ezzat-garras/)
- GitHub: [github.com/fady-ezzat-garras](https://github.com/fady-ezzat-garras)
