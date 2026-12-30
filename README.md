# Genovo Technologies

Genovo’s company site covers systems engineering, AI infrastructure and applied research. The project directory also features Asphallea, a separate company focused on AI agent security.

## Development

Use Node 22 with npm. Run `npm ci` followed by `npm run dev`. The site uses React, TypeScript, Vite and Tailwind CSS. Inter and the site artwork are served locally.

Run `npm run typecheck` and `npm run build` before deployment. Use `npm run preview` to review the built site. Hosting requires a fallback to index.html for React Router paths.

## Content

Edit portfolio entries, founders, engineering notes and vacancies in constants.ts. Department descriptions live in pages/Team.tsx. The homepage examples use local illustrative data. Update public/sitemap.xml when adding routes.

Contact and job forms use Web3Forms. To set the receiving inbox, configure VITE_WEB3FORMS_ACCESS_KEY as described in .env.example.


## Research lab

The main site links to `/research`. Study descriptions live in `pages/Research.tsx` and the original illustrations in `components/ResearchArt.tsx`. The `/rad#research` link is retained for older bookmarks.

The same build renders the lab at the root of `research.genovotech.com` when the hostname is assigned to this project. Company links on that hostname point to `www.genovotech.com`. Before enabling the subdomain, confirm the production Vercel project, assign the hostname there, and configure its project-specific DNS record in Cloudflare. Keep the main site links on `/research` until the subdomain is verified.
