# Charlie Thao · Full-Stack Software Engineer

[Résumé](public/documents/Charlie_Thao_Resume.pdf) · [GitHub](https://github.com/cthao309) · [Email](mailto:cthao309@gmail.com)

I’m a software engineer based in San Francisco. At Square, I helped build internal tools for employees. At The Last Mile, I developed web applications and supported students learning to code. I’m now building [AskWithin](#askwithin), a tool that helps employees find answers in company-approved documents.

This repository contains my personal portfolio. I built it with Next.js, React, TypeScript, and Tailwind CSS. The site uses the App Router, reusable React components, and local TypeScript files for content.

## Selected work

### Plant and Herb Identification AI

[Try the app](https://plant-ai-delta.vercel.app/) · [View source](https://github.com/cthao309/plant-ai)

I built a photo identification app that uses Pl@ntNet to suggest plant matches. For questions about medicinal uses, the app retrieves and ranks research from PubMed, then uses Google Gemini to summarize the evidence. I added checks for unsupported claims and citation mismatches.

### JOLT

I helped build an offline search engine for students without internet access. Our team used Node.js, Express.js, Apache Solr, and NGINX to make educational resources searchable, including PDFs, Word documents, videos, and a Stack Overflow data dump.

### AskWithin

As founder and developer, I’m building a document Q&A application with Next.js, Supabase, and the OpenAI API. Administrators choose which documents employees can query. Employees ask questions in plain English and receive answers based on those sources.

## Run the portfolio locally

Use Node.js 24 and npm. The portfolio runs without API keys or a database.

```bash
git clone https://github.com/cthao309/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run dev` while editing to see changes as you save.

## Update the site

| Content                        | Location                                   |
| ------------------------------ | ------------------------------------------ |
| Work history and roles         | `data/experience.ts`                       |
| Project descriptions and links | `data/projects.ts`                         |
| Skills and categories          | `data/toolkit.ts`                          |
| Introduction and social links  | `components/sections/Hero.tsx`             |
| Profile photo                  | `public/images/profile/charlie-thao.png`   |
| Résumé                         | `public/documents/Charlie_Thao_Resume.pdf` |
| Page title and social metadata | `app/layout.tsx`                           |
| Colors and typography          | `app/globals.css`                          |

### Add a project

1. Place a landscape illustration in `public/images/projects/`. A 16:9 image fits the card closely.
2. Add an object to the `projects` array in `data/projects.ts`, before the Coming soon entry.

```ts
{
  id: "example-project",
  title: "Example Project",
  description: "Describe what you built, who uses it, and how it works.",
  image: "/images/projects/example-project.png",
  liveUrl: "https://example.com",
},
```

Use a unique `id`. The card links to `liveUrl` first and falls back to `githubUrl`. Omit both for a project without a public link. The grid automatically adds rows and displays one, two, or three cards per row depending on screen width.

### Replace the résumé

Keep the same PDF filename to preserve the navigation link. Review the document before committing it because files in `public/` are accessible to visitors.

## Test a production build

Stop the development server, then run the checks from the repository root.

```bash
npx tsc --noEmit && npm run lint && npm run build && npm start
```

Open [localhost:3000](http://localhost:3000) and check the mobile menu, keyboard navigation, résumé, project links, and images. Rebuild after editing when testing with `npm start`.

## Deploy to Vercel

Live portfolio: https://charlie-thao.vercel.app/
