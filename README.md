# Saadia Asghar

A living résumé for Saadia Asghar, a data science undergraduate at GIKI who builds AI products, ships them under a deadline, and designs the interface around the model.

It collects the work in one place: the Najoomi AI internship, design at PreMed.PK, knowledge-graph research, campus leadership, and the products behind the hackathon placements.

## Run it locally

```bash
npm install
npm run dev -- --hostname 0.0.0.0 --port 4317
```

Open [http://127.0.0.1:4317](http://127.0.0.1:4317).

## Publish

Vercel is the host for the public site. Import [PortfolioSaadia](https://github.com/Saadia-Asghar/PortfolioSaadia) and leave `GITHUB_PAGES` unset, so the site is served at `/`. Build command: `npm run build`. Next.js writes a static export to `out/`.

GitHub Pages stays available as a second path. The workflow in `.github/workflows/pages.yml` builds with `basePath` `/PortfolioSaadia` only when `GITHUB_PAGES=true`. In the repo settings, set Pages to **GitHub Actions**. The Pages URL is [https://saadia-asghar.github.io/PortfolioSaadia/](https://saadia-asghar.github.io/PortfolioSaadia/).

The page at github.com/Saadia-Asghar is a different repository. Copy these files into `Saadia-Asghar/Saadia-Asghar`:

- `github-profile/README.md`
- `github-profile/orbit.svg`
- `github-profile/typewriter.svg`
- `github-profile/boot.svg`

Local `npm run dev` stays at `/`.

## What’s on the page

- A review path at the top: contact, proof, and a jump to every section
- Search across projects, templates, roles, skills, and certificates
- Moving hero: awards, a call waveform, and a cursor-reactive field
- A design desk: Figma product files and Canva templates from ACM, MLSA, and PreMed.PK, with chapter filters and a preview you can pin open
- Project sketches that keep moving: a race, a voice thread, a food map, a flipping ticket, a 3D cube
- Experience, research, ambassadorships, skills, and certifications from the latest résumé
- A hire form that opens an email, plus the résumé PDF at `/Saadia-Asghar-Resume.pdf`

## Contact

- Email: saadianigah@gmail.com
- Phone: +92 315 912 7771
- LinkedIn: [saadia-asghar](https://www.linkedin.com/in/saadia-asghar)
- GitHub: [Saadia-Asghar](https://github.com/Saadia-Asghar)
- Instagram: [@saadiaasghar_](https://www.instagram.com/saadiaasghar_)

Stack: Next.js, TypeScript, Tailwind CSS, and shadcn/ui.
