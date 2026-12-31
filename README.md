# The Collector’s Shelf — Online Book Catalogue

A static, archival-inspired online book catalogue built with **Astro** (Content Collections + Zod validation) and **Tailwind CSS**, configured for automated deployment to **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check content schema and build static site into ./dist
npm run preview  # Preview the production build locally
```

---

## Where to Add Book Photos (`public/images/books/<id>/`)

Each volume has its own dedicated folder under `public/images/books/<id>/`. Until a `.webp` scan is placed in that folder, the gallery automatically displays a styled archival placeholder showing the expected filename. Once you drop the matching `.webp` file in and rebuild, the real scan and fullscreen zoom lightbox activate automatically.

| Catalogue ID | Book Title | Folder | Included / Planned Scans |
| :--- | :--- | :--- | :--- |
| **001** | *Impressionism* | `public/images/books/001/` | **8 WebP scans included** (`01-cover.webp` – `08-plate-3.webp`) |
| **002** | *One World or None* | `public/images/books/002/` | **4 WebP scans included** (`01-spine.webp` – `04-cover-board.webp`) |
| **003** | *The Children of Sánchez* | `public/images/books/003/` | **5 WebP scans included** (`01-spine.webp` – `05-genealogy.webp`) |
| **004** | *Shipbuilding and Ships* | `public/images/books/004/` | **3 WebP scans included** (`01-cover.webp` – `03-spread-high-speed-craft.webp`) |
| **005** | *Stories from the Faerie Queene* | `public/images/books/005/` | **10 WebP scans included** (`01-cover.webp` – `10-plate-6.webp`) |
| **006** | *The Autobiography of Bertrand Russell* | `public/images/books/006/` | **7 WebP scans included** (`01-spine.webp` – `07-jacket-back.webp`) |
| **007** | *The Wonderful Wizard of Oz* | `public/images/books/007/` | **5 WebP scans included** (`01-cover.webp` – `05-illustration-ribbon.webp`) |
| **008** | *Twenty-One Stories* | `public/images/books/008/` | **3 WebP scans included** (`01-cover.webp` – `03-back-cover.webp`) |
| **009** | *My Early Life* | `public/images/books/009/` | **4 WebP scans included** (`01-spine.webp` – `04-plate-omdurman.webp`) |
| **010** | *The Book-Bills of Narcissus* | `public/images/books/010/` | **3 WebP scans included** (`01-spine.webp` – `03-cover.webp`) |
| **011** | *Brave New World* | `public/images/books/011/` | **4 WebP scans included** (`01-cover.webp` – `04-back-cover.webp`) |
| **012** | *Men Without Women* | `public/images/books/012/` | **4 WebP scans included** (`01-cover.webp` – `04-back-cover.webp`) |
| **013** | *Thoughts from Tagore* | `public/images/books/013/` | **3 WebP scans included** (`01-title-frontispiece.webp` – `03-cover.webp`) |
| **014** | *Tales & Poems* | `public/images/books/014/` | `01-cover.webp`, `02-copyright-contents.webp`, `03-back-cover.webp` |
| **015** | *Selected Writings* | `public/images/books/015/` | **3 WebP scans included** (`01-cover.webp` – `03-back-cover.webp`) |

> You can also rename or add extra scans by updating the `images:` list in the corresponding Markdown file under `src/content/books/`.

---

## Optimizing Photos to WebP

Aim for a longest edge of **1600–1800 px** at quality **82–85** so inscriptions and plates stay sharp in fullscreen zoom while loading quickly.

**Using `cwebp` (from `webp` / `libwebp`):**

```bash
cwebp -q 84 -resize 1800 0 input.jpg -o public/images/books/001/cover.webp
```

**Using Python (Pillow):**

```bash
python3 -c "
from PIL import Image
im = Image.open('input.jpg').convert('RGB')
im.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
im.save('public/images/books/001/cover.webp', 'WEBP', quality=84, method=6)
"
```

---

## Adding a New Book

1. Create a photo folder at `public/images/books/013/` and place your WebP scans inside.
2. Add a Markdown file at `src/content/books/013-your-book-slug.md` following the Zod schema in `src/content.config.ts`:

```markdown
---
id: "013"
title: "Your Book Title"
subtitle: "Optional Subtitle"
author: "Author Name"
year: "1954"
spineYear: "1954"
editionDetails: "First British edition, second impression."
publisher: "Publisher Name, London"
theme: "Literature & Fiction" # Art & Classics | Science & Philosophy | History & Politics | Literature & Fiction | Children's & Illustrated
standout: "One-line hook explaining what makes this copy special."
shortDescription: "Concise public summary shown at the top of the panel."
tags:
  - "first edition"
  - "1950s"
spineColor: "#2d3b2e"
spineTextColor: "#e4c87e"
spineHeight: "medium"  # tall | medium | compact
spineWidth: "standard" # thin | standard | thick
spineStyle: "cloth"    # cloth | gilt | paperback | modernist
images:
  - src: "/images/books/013/cover.webp"
    caption: "Front cover and spine."
notableFeatures:
  - "Original cloth binding with gilt stamping."
externalReferences:
  - label: "Reference Library Record"
    url: "https://example.org/record"
---

Full archival overview paragraphs go here in standard Markdown.
```

3. Run `npm run build` to verify the Zod frontmatter schema validates cleanly.

---

## Deploying to GitHub Pages

1. Update `site` and `base` in `astro.config.mjs` (replace `your-username` and set `base: '/your-repo-name'`, or `'/'` for a custom domain / user root site).
   - Note: `.github/workflows/deploy.yml` also passes `SITE_URL` and `BASE_PATH` automatically from GitHub Pages configuration during CI builds.
2. Push this repository to GitHub on the `main` branch.
3. In your GitHub repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Every push to `main` (or manual run from the **Actions** tab) builds and publishes the static catalogue automatically.
