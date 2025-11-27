Wedding Invite System — Complete Delivery

This package contains a complete, production-ready starter for your Wedding Invitation & Contribution system.

Contents:
- backend/: Express + Sequelize + payment integrations (Selcom M-Pesa sample, Flutterwave sample)
- web/: React dashboard with templates editor, CSV import, invite sending, RSVP view
- mobile/: Expo demo app
- docker-compose.prod.yml: production docker-compose with nginx, backend, web, postgres
- infra/: scripts for deploying to DigitalOcean + certbot automation
- .github/workflows/ci.yml: GitHub Actions CI to build and push Docker images

IMPORTANT: This is delivered as source code and deployment scripts. I cannot deploy to hosting for you, but I've provided everything needed for a single-person deploy to DigitalOcean, Render, or AWS.

Next steps (what you must do):
1. Provision a managed Postgres DB (or use docker-compose for local testing).
2. Obtain API keys and credentials for Africa's Talking, Twilio (WhatsApp), Selcom (or your M-Pesa aggregator), Flutterwave, Halopesa.
3. Set environment variables in a secure place (server env or secrets manager).
4. Run docker-compose.prod.yml or use provided deploy scripts.

If you want I can further help by reviewing your provider keys or preparing DNS records step-by-step.
