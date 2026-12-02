# Ale Martinez, PhD — personal website

Live at **https://alejandra-martinez.com/**

Personal academic site for Ale Martinez, PhD: home/bio (English and Spanish), publications, and contact.
Built with React, TypeScript, React Router and Vite, and hosted on Firebase Hosting.

## Development

```sh
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## Deploy

Requires the [Firebase CLI](https://firebase.google.com/docs/cli) and access to the Firebase project.

```sh
npm run deploy    # builds, then runs `firebase deploy --only hosting`
```

## Project layout

| Path | Purpose |
| --- | --- |
| `src/main.tsx` | App entry, pages and routes (`/`, `/publications`, `/contact`) |
| `src/icons.tsx` | SVG icon components |
| `src/styles.css` | Site styles |
| `src/firebase.js` | Firebase config and analytics setup |
| `public/` | Static assets: photos, favicons, and the CV PDF served by the site |
| `cv/` | LaTeX source for the CV (`alejandra_martinez_cv.tex`) and compiled PDF |

## Updating the CV

Edit `cv/alejandra_martinez_cv.tex` and compile it with a LaTeX engine (e.g. `latexmk -xelatex`).
Then copy the resulting PDF to `public/cv_martinez_alejandra.pdf` so the website serves the new version.

## Notes

The Firebase web config in `src/firebase.js` is intentionally public (it ships in every Firebase web app).
Access is controlled by restricting the API key to the site's domain in Google Cloud Console.
