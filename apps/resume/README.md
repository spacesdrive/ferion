# resume

The resume at `resume.tech.ujjwal.fyi`, as a plain HTML page with no build step. It shows an A4 sheet on wide
screens and a readable column on phones, and its Download menu saves the resume as PDF, Word, Markdown, plain text,
JSON (the [JSON Resume](https://jsonresume.org) schema) or CSV.

## Files

| File | What it does |
| --- | --- |
| `resume.js` | The resume itself. Every format, the page and the PDF are built from this one object |
| `render.js` | Turns the data into single-column HTML with standard headings, so applicant tracking systems can read it |
| `formats.js` | Builds the Markdown, text, CSV and JSON Resume downloads |
| `docx/` | Builds the Word download as a real `.docx`: `build.js` lays out the sections, `parts.js` holds the styles and package files, `zip.js` packs them |
| `app.js` | Renders the sheet and wires up the Download menu |
| `index.html` | The page, its styles and the print styles that make the PDF one clean A4 page |
| `_headers` | Tells browsers to check for a newer copy on every visit, so an edit shows up straight away |

## Updating the resume

Edit `resume.js` and push. Keep it to one A4 page: preview with `python -m http.server` in this folder and use the
browser's print preview to check the page count.

## Deploying

Pushes to `main` that touch this folder run `.github/workflows/deploy-resume.yml`. It stamps the commit id on every script link,
so a release never shows cached scripts from the last one, prints the page to `Ujjwal_Kumar_Rai_Resume.pdf` with
headless Chrome, then deploys the folder to the `resume` Cloudflare Pages project.
The PDF is not committed (see `.gitignore`); on a local preview the PDF option falls back to the browser's Save as PDF.
