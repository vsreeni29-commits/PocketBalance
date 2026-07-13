# Pocket Balance

Pocket Balance is a mobile-first personal money tracker for debit balances and
credit-card availability. It runs entirely in the browser and keeps financial
data on the user's device using local storage.

## Features

- Separate debit and credit-card opening balances
- Expense and cash-in transactions
- Automatic account-specific closing balances
- Monthly recurring mandatory payments
- Excel-compatible CSV export
- Fresh-month reset with closing-balance carry-forward
- Responsive, installable Progressive Web App
- Offline fallback after the first successful load

## Live app

GitHub Pages: <https://vsreeni29-commits.github.io/PocketBalance/>

## Run locally

```bash
npm test
npm run build
```

The static GitHub Pages output is generated in `public/`. You can serve that
folder with any static web server.

## Project structure

- `worker/index.js` — complete app source and edge-worker entry point
- `scripts/build-pages.mjs` — converts the worker routes into static Pages files
- `public/` — generated static application deployed to GitHub Pages
- `tests/` — application and installability checks
- `.github/workflows/pages.yml` — automated GitHub Pages deployment

## Privacy

No transaction data is sent to a server. Browser data is device-specific and
can be removed by clearing site storage. Export the CSV before clearing browser
data or starting a fresh month if you need a permanent record.
