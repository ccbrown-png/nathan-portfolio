# Nathan's engineering portfolio

Next.js (App Router) site with three case studies. Deployed on Vercel.

## Where things live

- `content/projects/*.md`: one case study per file. Frontmatter fields: `title`, `slug`, `order`, `oneLiner`, `tags`, `context`, `heroVideo` (optional), `heroImage`, `links`. The body has five `##` sections: The Problem, My Role, What I Did, Results, What I'd Do Differently.
- `content/project-media.ts`: alt text, captions and pixel sizes for each project's hero and gallery.
- `public/projects/<slug>/`: the media files. Images are WebP or PNG at most 1600px wide; videos are H.264 MP4 with no audio.
- `content/site.ts`: name, school, graduation, contact links. Leave a field empty and the site hides whatever depends on it.
- `components/ClawHero.tsx`: the conveyor animation on the home page. Boxes cycle through the projects in `order`.
- `app/globals.css`: color, font and radius tokens.

## Still needed from Nathan

See the `TODO(content)` comments in `content/site.ts`, `app/about/page.tsx` and `components/site-footer.tsx`: full name, email, LinkedIn, resume PDF and a short bio. The Mars rover slides link goes in `content/projects/mars-rover-arm-control.md`.

## Commands

`npm run dev` to work locally, `npm run build` to check a production build, `vercel --prod` to deploy.
