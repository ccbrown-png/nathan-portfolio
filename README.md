# Nathan's engineering portfolio

Next.js (App Router) site with three case studies. Deployed on Vercel.

## Where things live

- `content/projects/*.md`: one case study per file. Frontmatter fields: `title`, `slug`, `order`, `oneLiner`, `heroVideo` (optional), `heroImage`, `links`. The body has five `##` sections: The Problem, My Role, What I Did, Results, What I'd Do Differently.
- `content/project-media.ts`: alt text, captions and pixel sizes for each project's hero and gallery.
- `public/projects/<slug>/`: the media files. Images are WebP or PNG at most 1600px wide; videos are H.264 MP4 with no audio.
- `content/site.ts`: name, hero copy, contact links, resume path and the nav links.
- `components/robot-arm-banner.tsx`: the decorative conveyor strip above the footer. Box size, speed and colors are in its `CONFIG` block.
- `app/globals.css`: color, font and radius tokens.

## Still needed from Nathan

See the `TODO(content)` comments in `content/site.ts`: email, LinkedIn and the resume PDF at `public/resume.pdf`. The Mars rover slides link goes in `content/projects/mars-rover-arm-control.md`.

## Commands

`npm run dev` to work locally, `npm run build` to check a production build, `vercel --prod` to deploy.
