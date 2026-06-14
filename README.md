# Alex Morgan — Portfolio

A minimal, clean portfolio site built with **React + Vite**.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── Hero.jsx / .module.css
│   ├── About.jsx / .module.css
│   ├── Experience.jsx / .module.css
│   ├── Skills.jsx / .module.css
│   ├── Projects.jsx / .module.css
│   ├── Contact.jsx / .module.css
│   └── Footer.jsx / .module.css
├── data/
│   └── portfolio.js       ← Edit all your content here
├── App.jsx
├── main.jsx
└── index.css              ← Global CSS variables & resets
```

## Getting Started

```bash
npm install
npm run dev
```

## Personalise

All content lives in **`src/data/portfolio.js`** — edit your name, bio, experience, skills, and projects there. No need to touch the components.

## Build & Deploy

```bash
npm run build        # Outputs to /dist
npm run preview      # Preview production build locally
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag & drop the /dist folder to netlify.com/drop
```

### Deploy to GitHub Pages
Add this to `vite.config.js`:
```js
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})
```
Then push to GitHub and enable Pages from the `dist` folder or use the `gh-pages` package.
