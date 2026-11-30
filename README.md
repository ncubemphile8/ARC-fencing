# ARC Fencing & Maintenance website

Premium marketing website deployed on Vercel from the `main` branch.

## Server integrations

The public website can run without credentials. To enable AI-powered chat and direct email delivery of quote enquiries, add these Vercel Environment Variables:

- `OPENAI_API_KEY` — server-side key for the ARC website assistant.
- `OPENAI_MODEL` — optional; defaults to `gpt-4o-mini`.
- `RESEND_API_KEY` — server-side Resend API key for quote email delivery.
- `ARC_EMAIL_FROM` — sender address verified in Resend.
- `ARC_QUOTE_TO` — optional recipient; defaults to `Riaan@arcfencing.co.za`.

Redeploy after adding or changing variables. Never put secrets in browser-side code or commit them to Git.

If the quote-email service is not configured, the form falls back to the visitor's email application. If the AI service is not configured, the assistant falls back to its local FAQ. API endpoints are in `api/chat.js` and `api/quote.js`.

## Accuracy and limitations

Company history, service descriptions, project milestones, contact person and address are based on the supplied 2025 ARC Fencing company profile. The interactive fence is illustrative only, not an engineering drawing or construction specification.
