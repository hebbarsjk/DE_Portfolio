# Sudhanva Hebbar  -  Azure Data Engineer Portfolio

Personal portfolio site for an Azure Data Engineer with 5 years of IT experience.

## Features

- Hero with name, role, and CTAs
- About, skills, and certifications sections
- Contact links for **email**, **phone**, and [GitHub](https://github.com/hebbarsjk)
- **Download latest resume** (`assets/Sudhanva_Hebbar_Resume.pdf`)

## Quick start

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Update your details

Edit `js/config.js`:

```js
window.PORTFOLIO_CONFIG = {
  name: "Sudhanva Hebbar",
  email: "your.real.email@example.com",
  phone: "+91 XXXXX XXXXX",
  github: "https://github.com/hebbarsjk",
  resumePath: "assets/Sudhanva_Hebbar_Resume.pdf",
  // ...
};
```

Replace `assets/Sudhanva_Hebbar_Resume.pdf` with your current resume (keep the same filename, or update `resumePath` / `resumeFileName`).

## Deploy

Any static host works: GitHub Pages, Netlify, Cloudflare Pages, or Azure Static Web Apps.
