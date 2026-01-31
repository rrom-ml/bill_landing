# Bill landing page

Static landing page for an AI-powered credit card statement app concept:

- Upload end-of-month statement PDFs (concept) and automatically parse + categorize expenses with AI
- Get actionable tips to reduce spend
- Understand credit card balances (statement vs current, minimum due, due date, utilization estimate)

## Files

- `index.html`: page content
- `styles.css`: styling (responsive + dark/light)
- `script.js`: small interactions (mobile nav, smooth scrolling, demo, waitlist toast)
- `assets/`: logo + favicon

## Run locally

Option A: open the file directly

- Open `landing_page/index.html` in your browser

Option B: run a tiny local server (recommended)

```bash
cd /home/rrom/Documents/code_repos/landing_page
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- The “Interactive demo” is **mock** (it does not upload or parse your PDF).
- The waitlist form is also **demo-only** (it stores the email in your browser’s localStorage to simulate a flow).

