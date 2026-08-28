# Sourabh Manjhi — Portfolio

Personal portfolio for software development internships and placements.

## Edit content

All copy, links, skills, projects, education, experience, DSA stats, and certifications live in:

`src/data/portfolio.ts`

Replace `public/resume.pdf` with your actual resume.

Social URLs, email, college name, and GitHub/live demo links are placeholders.

## Contact form

Set `VITE_CONTACT_ENDPOINT` in `.env` (see `.env.example`) to POST JSON `{ name, email, subject, message }` to your provider. No API keys belong in the frontend.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Docker

```bash
docker compose up --build
```

Opens on http://localhost:8080
