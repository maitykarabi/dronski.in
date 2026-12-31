# Deployment and production setup

## A. Publish the static website at dronski.in/academy

The exact steps depend on your current hosting provider and how `dronski.in` is built. Do not overwrite the existing homepage.

1. Back up the current website and hosting files.
2. Create a folder named `academy` in the site's public web root (often `public_html/academy/`).
3. Upload `index.html`, `styles.css`, `script.js`, `admin.html`, `privacy.html` and this documentation into that folder.
4. Visit `https://dronski.in/academy/` and test desktop and mobile layouts.
5. Add a link to `/academy/` from your existing Dronski website navigation.
6. Enable HTTPS/SSL in your hosting control panel.

If the site is WordPress, use a child page/template or a separate static folder rather than replacing WordPress core files. Ask your hosting provider where the public web root is if unsure.

## B. Connect the enquiry form

The included form is a browser-only demonstration. For real enquiries:

1. Create a backend endpoint such as `POST /api/enquiries`.
2. Validate and sanitise all fields on the server; enforce rate limits and spam protection.
3. Store enquiries in a database with restricted access and backups.
4. Send notification email using a server-side email provider.
5. Change the submit handler in `script.js` to `fetch('/api/enquiries', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(lead) })`.
6. Add consent language and a retention/deletion process that matches your privacy notice.

Do not trust browser validation alone.

## C. Student registration and admin dashboard

Use a backend service or custom API for:
- Student accounts, secure password hashing and session management.
- Role-based access control for admins/instructors/students.
- Course enrolments, progress and assignment records.
- Server-side validation, CSRF protection where applicable, audit logs and backups.

Do not use the included `admin.html` for real student data. It has no authentication and reads only the current browser's localStorage.

## D. Payment gateway

Use a provider available to your business (for example, Razorpay or Cashfree in India), subject to its onboarding and compliance requirements.

Recommended safe flow:
1. Student selects a confirmed course and clicks Pay.
2. Browser calls your backend to create an order.
3. Backend creates the order with the gateway using a secret key stored only on the server.
4. Gateway-hosted checkout handles payment details.
5. Backend verifies the signature and payment status.
6. A verified webhook updates the enrolment record.
7. Show confirmation only after server-side verification.

Never store card data, CVV, UPI PIN or gateway secret keys in this static site. Add clear fee, tax, refund and cancellation terms before accepting payment.

## E. AI learning assistant

The included assistant is a local demo with canned responses. For real AI:
1. Add a server endpoint, e.g. `POST /api/assistant`.
2. Store the AI provider key in server environment variables.
3. Apply authentication or abuse limits, usage quotas and content safety checks.
4. Avoid sending student personal or sensitive data to the model unless you have a lawful basis and suitable safeguards.
5. Add a clear AI-use notice and a way to reach a human mentor.

Change the assistant JavaScript to call your endpoint. Never expose provider API keys in `script.js`.

## F. Before launch checklist

- [ ] Replace sample course durations, fees and offers with verified details.
- [ ] Add instructor profiles, real credentials and course syllabus.
- [ ] Confirm business email, phone and address.
- [ ] Configure enquiry backend and test notifications.
- [ ] Configure secure login and role-protected admin.
- [ ] Configure payment gateway and verify webhooks.
- [ ] Replace local assistant with backend AI integration if desired.
- [ ] Publish reviewed privacy, terms, refund and cancellation policies.
- [ ] Test keyboard navigation, form validation, mobile display and performance.
- [ ] Add analytics only with appropriate privacy disclosures/consent.
- [ ] Remove or protect the demo admin page before real student data is collected.

## G. Suggested production architecture

Static frontend (this folder) → HTTPS API backend → database/email provider/payment gateway/AI provider. Keep all secrets and privileged operations on the backend.
