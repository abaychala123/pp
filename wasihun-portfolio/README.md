# Wasihun Teferi — Portfolio Website

A static React + Vite portfolio, ready for GitHub Pages. No backend.

## 1. Edit your content
Open `src/data/portfolioData.js`. Name, bio, skills, projects, certificates, links and the contact form endpoint are all there.

## 2. Replace placeholders
Upload your own files into `public/images/` and `public/`:
- `profile.jpg` → then set `image: 'images/profile.jpg'` in `portfolioData.js`
- project screenshots, `certificate.jpg` (same idea: update the `image` path)
- `resume.pdf` → replace the placeholder with your real resume (same file name)

## 3. Contact form (Formspree)
1. Create a free account and a form at https://formspree.io
2. Copy the endpoint (looks like `https://formspree.io/f/abcdwxyz`)
3. Paste it into `contact.formspreeEndpoint` in `portfolioData.js`

Until then the form validates but shows a "not connected" message. Email/GitHub/LinkedIn/Telegram buttons stay hidden until you add real links.

## 4. Publish from your phone (GitHub Actions + Pages)
1. In the GitHub app or browser, create a **public** repository named **wasihun-portfolio**. (If you choose another name, change `base` in `vite.config.js` to `'/your-repo-name/'`.)
2. Upload the extracted project files (see below).
3. Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Repository → **Actions** tab → wait for "Deploy to GitHub Pages" to turn green (1–3 minutes).
5. Your site: `https://YOUR-USERNAME.github.io/wasihun-portfolio/`

### Uploading from Android
- Download the ZIP and extract it with the Files app (long-press → Extract).
- In your browser, open the repo, switch to **Desktop site** in the browser menu, then **Add file → Upload files**. Select everything from inside the extracted folder (including `src` and `public` folders) and **Commit changes**.
- Folders starting with a dot are often hidden on phones. If `.github/workflows/deploy.yml` did not upload, use **Add file → Create new file**, type the name `.github/workflows/deploy.yml` (typing `/` creates folders), paste the contents of that file, and commit.
- Do not upload `node_modules` or `dist`.

## 5. Update the site later
Open a file in the repo (for example `src/data/portfolioData.js`), tap the pencil icon, edit, and commit. The Action rebuilds and republishes automatically.

## Optional: run locally (computer)
`npm install` then `npm run dev`. Build with `npm run build`.
