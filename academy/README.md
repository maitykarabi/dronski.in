# Dronski Academy website

A responsive dark-premium education website built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — public landing page, programs, pricing, enquiry form and AI study companion demo
- `styles.css` — responsive visual design
- `script.js` — navigation, enquiry demo storage and local assistant responses
- `admin.html` — local demo enquiry dashboard and CSV export
- `privacy.html` — privacy notice starter (must be customised)
- `DEPLOYMENT.md` — deployment and production integration checklist

## Run locally

1. Download and extract the ZIP.
2. Open `index.html` in a browser, or use a local static server:
   - Python: `python -m http.server 8000`
   - Visit `http://localhost:8000`
3. Submit a test enquiry. The demo stores it in the current browser's `localStorage`.
4. Open `admin.html` in the same browser to view/export that demo enquiry.

## Important production limitations

This is a static front-end starter, not a production learning management system.

- Enquiry form: currently stores data only in the visitor's browser. It does not send email or save to a central database.
- Student registration/login: a real account system needs a backend, secure password hashing, sessions, rate limiting and account recovery.
- Admin: `admin.html` is intentionally an unsecured local demo. Do not publish it with real student data.
- Payments: no payment is collected. Integrate a gateway using server-created orders and server-verified payment webhooks. Never put secret keys in browser JavaScript.
- AI assistant: current responses are local sample guidance. Connect an AI model through a backend endpoint; never expose an API key in client-side code.
- Legal: update privacy notice, terms, refund/cancellation policy, business details, tax and consumer disclosures before taking payments.

See `DEPLOYMENT.md` for next steps.
