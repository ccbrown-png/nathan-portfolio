# Nathan Engineering Portfolio

A Next.js App Router portfolio for a mechanical engineering student. Project content is stored in Markdown, and site-wide details live in one TypeScript file.

## Add a project

1. Create a Markdown file in `content/projects`, for example `my-project.md`.
2. Add frontmatter with the fields below. Keep `slug` unique and match it to the image folder.

   ```yaml
   ---
   title: "Project title"
   slug: "project-slug"
   summary: "A concise one-line project summary."
   date: "2026"
   tags:
     - Robotics
     - CAD
   cover: "/projects/project-slug/cover.svg"
   featured: true
   order: 4
   ---
   ```

3. Add the five required Markdown sections in this order: `The Problem`, `My Role`, `What I Did`, `Results`, and `What I'd Do Differently`.
4. Put the cover and gallery images in `public/projects/project-slug/`. The gallery currently expects `detail-01.svg` and `detail-02.svg` alongside `cover.svg`.
5. To update the home page featured grid, set `featured` to `true`. The `order` number controls project ordering.

## Update site details

Edit `content/site.ts` to update the name, headline, introduction, email, LinkedIn, resume path, location, and site description. Replace `public/resume.pdf` with the current resume PDF.

## Run locally

Install dependencies with `npm install`, then start the development server with `npm run dev`. Build for production with `npm run build`.
