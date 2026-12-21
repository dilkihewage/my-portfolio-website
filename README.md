# My Portfolio Website

A responsive personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

From the project directory, start a static file server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html` — Portfolio sections and page metadata
- `assets/css/style.css` — Responsive styles and theme tokens
- `assets/js/script.js` — Project, skill, education, and certificate rendering; navigation and theme behavior
- `assets/images/` — Portrait, project imagery, CV, and favicon
- `assets/certificates/` — Certificate PDFs

Project repositories, Figma prototypes, and certificates are linked from their respective cards. The contact section uses email and profile links rather than a form without a configured submission service.