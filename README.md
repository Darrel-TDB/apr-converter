# APR ↔ Monthly Add-on Rate Converter

Internal tool for Tonik Loans Product. Converts between Monthly Add-on Rate and APR (and vice versa) using the standard formula:

> EMI = Principal × (1 + Add-on × n) / n  
> APR = RATE(n, −EMI, Principal) × 12

---

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## Deploy to GitHub Pages

### One-time setup

1. Push this folder to a GitHub repo (e.g. `tonik-apr-converter`)

2. Install the GitHub Pages deploy plugin:
```bash
npm install --save-dev gh-pages
```

3. Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

4. In `vite.config.js`, set `base` to your repo name:
```js
base: '/tonik-apr-converter/',
```

5. Deploy:
```bash
npm run deploy
```

6. In your GitHub repo → Settings → Pages → set source to `gh-pages` branch

Your app will be live at:  
`https://<your-github-username>.github.io/tonik-apr-converter/`

---

## Formulas used

| Direction | Formula |
|---|---|
| Add-on → APR | EMI = Principal × (1 + Add-on × n) / n → APR = RATE(n, −EMI, Principal) × 12 |
| APR → Add-on | EMI = PMT(APR/12, n, −Principal) → Add-on = (EMI × n / Principal − 1) / n |

RATE is solved via Newton-Raphson iteration (same as Excel's RATE function).
