# Automation & Robotics Engineering Portfolio

A premium, responsive personal portfolio website for an Automation and Robotics Engineering
graduate, built with **React + Vite**, styled with pure CSS, and ready for **free hosting on
GitHub Pages**. No backend, no paid services.

---

## 1. Project structure

```
automation-robotics-portfolio/
├── index.html                  # HTML shell + SEO metadata (edit title/description here)
├── package.json
├── vite.config.js              # Vite config — GitHub Pages base path is set here
├── public/
│   ├── favicon.png
│   ├── images/
│   │   ├── profile/profile.jpg            # ← your photo
│   │   ├── projects/
│   │   │   ├── gaze-robot/                # project 1 photos
│   │   │   ├── arrow-detection/         # project 2 photos
│   │   │   └── machine-allocation/      # project 3 photos
│   │   └── certificates/                  # certificate scans
│   ├── videos/
│   │   ├── gaze-robot/                    # .mp4 demos
│   │   ├── arrow-detection/
│   │   └── machine-allocation/
│   └── documents/
│       ├── cv.pdf                         # ← replace with your real CV
│       └── project-reports/               # optional PDF reports
└── src/
    ├── main.jsx, App.jsx, index.css
    ├── data/                    # ★ ALL editable content lives here
    │   ├── site.js              # name, email, LinkedIn, GitHub, CV path
    │   ├── projects.js          # ★ project info + image/video/document paths
    │   ├── skills.js            # skill categories
    │   ├── experience.js        # industrial training timeline
    │   └── education.js         # education + certifications
    └── components/              # Navbar, Hero, About, Skills, Projects,
                                 # Experience, Gallery, Education, Contact, Footer, Lightbox
```

## 2. Installing and running locally

You need [Node.js](https://nodejs.org) (LTS version recommended). It includes `npm`.

```bash
# 1. Go into the project folder
cd automation-robotics-portfolio

# 2. Install dependencies
npm install

# 3. Start the local dev server (opens http://localhost:5173)
npm run dev

# 4. Build the production version (output goes to dist/)
npm run build
```

## 3. Editing your information

| What to change | Where |
|---|---|
| Your name, email, LinkedIn, GitHub, CV file | `src/data/site.js` |
| Project descriptions, technologies, results | `src/data/projects.js` |
| Skill categories | `src/data/skills.js` |
| Internship / industrial training | `src/data/experience.js` |
| Degrees and certificates | `src/data/education.js` |
| Page title / SEO description | `index.html` (the `<title>` and `<meta>` tags) |

All placeholder text is clearly marked — replace it, but do not invent qualifications.

## 4. Adding your own images, videos and PDFs

The workflow is always the same: **copy the file into the right folder, then add its
relative path to `src/data/projects.js`.**

### Add an image to a project

```bash
# e.g. put your robot photo here:
cp my-robot-photo.jpg public/images/projects/gaze-robot/
```

Then open `src/data/projects.js`, find the project, and add it:

```js
images: [
  { src: 'images/projects/gaze-robot/robot-design.jpg', caption: 'SolidWorks robot design' },
  { src: 'images/projects/gaze-robot/my-robot-photo.jpg', caption: 'Final assembled robot' }, // ← added
]
```

### Add a video

```bash
cp demo.mp4 public/videos/gaze-robot/
```

```js
videos: [
  { src: 'videos/gaze-robot/robot-demo.mp4', caption: 'Working robot demonstration' },
  { src: 'videos/gaze-robot/demo.mp4', caption: 'Field test' }, // ← added
]
```

> **Important:** use lowercase filenames without spaces (use `-` or `_`), and keep the
> path in the data file **relative to `public/`** (no leading `/`). Video files should be
> MP4 (H.264) for maximum browser compatibility.

### Add a PDF report

```bash
cp report.pdf public/documents/project-reports/
```

```js
documents: [
  { src: 'documents/project-reports/report.pdf', label: 'Final Project Report' },
]
```

### Replace your CV and profile photo

- CV: overwrite `public/documents/cv.pdf` with your real CV (keep the filename, or
  update `cvPath` in `src/data/site.js`).
- Photo: overwrite `public/images/profile/profile.jpg`.

### Add a completely new project

In `src/data/projects.js` add a new object to the array (copy an existing one and change
everything). The project cards, gallery filters, and detail modal update automatically.

**Image performance:** resize photos to ~1600 px wide and compress (e.g. with
https://squoosh.app or https://imageoptim.com). Keep videos short and compressed
(720p is plenty for web demos).

## 5. Deploying to GitHub Pages (free)

### Step A — create the repository

1. Go to https://github.com/new
2. Name the repo **exactly** `automation-robotics-portfolio` (recommended; if you choose
   another name, update `base` in `vite.config.js` to match)
3. Keep it **Public**, then create the repository.

### Step B — install Git (skip if already installed)

- Download from https://git-scm.com/downloads and install with default options.
- Verify: `git --version`

### Step C — upload the project

```bash
cd automation-robotics-portfolio

git init
git add .
git commit -m "Initial portfolio website"

# paste YOUR repo URL here:
git remote add origin https://github.com/YOUR-USERNAME/automation-robotics-portfolio.git
git branch -M main
git push -u origin main
```

> Tip: on Windows, if `git init` says "repository already exists", delete any hidden
> `.git` folder first.

### Step D — check the Vite base path

In `vite.config.js`:

- Repo named `automation-robotics-portfolio` → `base: '/automation-robotics-portfolio/'`
  (already the default — fine).
- Repo named `YOUR-USERNAME.github.io` (user site) → change to `base: '/'`.

### Step E — deploy

**Option 1 — GitHub Actions (recommended, automatic on every push).**
Create the file `.github/workflows/deploy.yml` in your repo:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then in your repo: **Settings → Pages → Source: GitHub Actions**, and push.

**Option 2 — manual deploy (gh-pages package, also provided):**

```bash
npm install
npm run deploy   # builds + pushes dist to the gh-pages branch
```

Then: **Settings → Pages → Source: Deploy from a branch → branch `gh-pages` / (root)**.

Your site will be live at:
`https://YOUR-USERNAME.github.io/automation-robotics-portfolio/`

## 6. Updating the website later

Everything in `public/` (images, videos, PDFs) is served as-is. To update:

```bash
# 1. copy new files into public/... and edit src/data/*.js if adding entries
git add .
git commit -m "Add new project photos"
git push            # if using GitHub Actions this redeploys automatically

# if using gh-pages instead:
npm run deploy
```

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| Site loads but no CSS/images (404s) | Wrong `base` in `vite.config.js` — it must match your repo name with slashes: `/repo-name/`. Rebuild and redeploy. |
| `npm` not found | Install Node.js LTS from https://nodejs.org, restart the terminal. |
| Blank page after deploy | Open browser DevTools (F12) → Console for errors. Usually the `base` problem above. |
| Images work locally but not on Pages | Filenames are case-sensitive on GitHub Pages — `Photo.JPG` ≠ `photo.jpg`. |
| Video won't play | Re-encode to MP4 H.264 + AAC (e.g. with HandBrake). Very large files also slow the page. |
| Contact form does nothing | Set `FORMSPREE_ENDPOINT` in `src/components/Contact.jsx` (free account at formspree.io). Until then the button only shows a confirmation. |
| Changes not visible after push | Hard-refresh (Ctrl+Shift+R); GitHub Pages can take 1–2 minutes to update. |
| `src` ref error with gh-pages | Commit `vite.config.js` and `package.json` first: `git add vite.config.js package.json && git commit -m "config"` |

## 8. Notes

- No backend is required anywhere. The only optional third-party service is Formspree
  (free tier) for the contact form.
- Skill indicators intentionally show **no proficiency percentages** (no invented numbers).
- Keep confidential company information out of `src/data/experience.js` and the gallery.
#   a u t o m a t i o n - r o b o t i c s - p o r t f o l i o  
 #   a u t o m a t i o n - r o b o t i c s - p o r t f o l i o  
 