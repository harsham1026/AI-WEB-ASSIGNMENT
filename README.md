# Harsha M — Resume, Bio-data & Portfolio Website

A clean, modern, responsive multi-page Resume, Bio-data, and Project Showcase website built with pure **HTML5**, **CSS3**, **JavaScript**, and **jQuery (via CDN)** — ready for zero-build static deployment on **Vercel** or **GitHub Pages**.

## Folder Structure

```text
├── index.html       # Landing page with hero, profile summary & navigation cards
├── resume.html      # Academic & technical resume with print/PDF export (@media print)
├── biodata.html     # Formal structured Bio-data with declaration section
├── projects.html    # Projects & APIs showcase with jQuery filtering
├── css/
│   └── style.css    # Shared stylesheet (CSS variables, dark/light theme, print CSS)
├── js/
│   └── script.js    # Theme toggle (localStorage), active nav, mobile menu, jQuery filters
└── README.md
```

## Deploying to Vercel

1. Push this folder to a GitHub repository (or import directly via Vercel CLI).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave **Framework Preset** as `Other` and **Build Command** empty (zero build steps required).
4. Click **Deploy**.

Or deploy via the Vercel CLI from the project root:

```bash
npx vercel --prod
```

## Deploying to GitHub Pages

1. Push this project to a GitHub repository.
2. Open **Settings &rarr; Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose your `main` branch and `/ (root)` folder, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.
