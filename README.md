# B. Preethi — portfolio

React, TypeScript and Vite.

    npm install
    npm run dev       # local development
    npm run build     # production build in dist/
    npm run preview   # serve the build

## Editing
- Text, dates, skills, certificates: `src/data/profile.ts`
- Projects and case studies: `src/data/projects.ts`
- Page titles and descriptions: `src/data/meta.json`
- Resume: replace `public/docs/Preethi_B_Resume.pdf` (export it **without a phone number**)
- Images: `public/img/`
- Night-sky effects: `src/components/Sky.tsx`; moon and orbit lines: `src/components/Moon.tsx`

## Free deployment (Vercel)
1. Push this folder to a new GitHub repository.
2. On vercel.com choose "Add New → Project" and import it.
3. Framework preset: Vite. Press Deploy.

Netlify also works (build command `npm run build`, publish directory `dist`).
GitHub Pages works only from a `username.github.io` repository, because the site uses root paths.
