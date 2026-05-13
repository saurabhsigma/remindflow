# RemindFlow

RemindFlow is a production-ready SaaS MVP for Indian SMBs that want to automate WhatsApp reminders without turning their workflow into a CRM.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- NextAuth with credentials auth
- MongoDB Atlas with Mongoose
- Meta WhatsApp Cloud API
- Razorpay subscriptions
- `node-cron` reminder processor
- Sonner toasts

## Core product scope

- Marketing website with premium dark SaaS styling
- Email/password authentication
- Protected dashboard routes
- Customer CRUD
- Reminder CRUD
- Recurring reminder support
- Reminder history logs
- WhatsApp delivery service wrapper with retry handling
- Billing page with Razorpay subscription creation endpoint
- Vercel-friendly cron endpoint at `/api/reminders/run`

## Project structure

```text
app/
  (marketing)/        landing page
  (auth)/             login and registration
  (app)/              protected dashboard, customers, reminders, billing
  api/                auth, CRUD, checkout, webhook, cron trigger
components/
  dashboard/          app shell, stats, forms, tables
  marketing/          landing page sections
  ui/                 reusable primitives
lib/
  auth.ts             NextAuth config
  db.ts               MongoDB connection
  reminder-runner.ts  WhatsApp reminder processing
  whatsapp.ts         Meta API integration
  razorpay.ts         Razorpay client and pricing config
```

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy the env file and fill in credentials:

```bash
cp .env.example .env.local
```

3. Run the app:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Environment variables

- `MONGODB_URI`: MongoDB Atlas connection string
- `NEXTAUTH_SECRET`: Secret for JWT/session signing
- `NEXTAUTH_URL`: Base URL for auth callbacks
- `WHATSAPP_ACCESS_TOKEN`: Meta Cloud API token
- `WHATSAPP_PHONE_NUMBER_ID`: WhatsApp business phone number ID
- `RAZORPAY_KEY_ID`: Razorpay public key
- `RAZORPAY_KEY_SECRET`: Razorpay secret key
- `RAZORPAY_WEBHOOK_SECRET`: Secret used to validate Razorpay webhook signatures
- `RAZORPAY_STARTER_PLAN_ID`: Razorpay subscription plan ID for Starter
- `RAZORPAY_PRO_PLAN_ID`: Razorpay subscription plan ID for Pro
- `NEXT_PUBLIC_APP_URL`: Public app URL

## WhatsApp delivery flow

- Reminders are stored in MongoDB with schedule, frequency, status, and logs.
- `processPendingReminders()` finds due reminders and sends messages via Meta Cloud API.
- Failed sends increase the retry counter and create a failure log.
- Recurring reminders are rescheduled automatically after successful delivery.

## Scheduling options

This repo includes two ways to trigger reminder processing:

1. `node-cron` through `startReminderCron()` for long-running Node environments.
2. A Vercel cron-compatible route at `/api/reminders/run`.

For Vercel, wire the route into `vercel.json` or the Vercel Cron Jobs UI.

## Razorpay notes

The `/api/checkout` route creates a subscription and returns a `subscriptionId`.
To complete the frontend checkout flow, mount Razorpay Checkout in the client using that subscription ID and your public key.

## Important implementation notes

- The landing page hero draws its visual language from `refer.html`, while the rest of the product UI is custom-built.
- This app intentionally focuses on reminder automation, not CRM pipelines, campaigns, or ERP workflows.
- In serverless deployments, cron execution should rely on the route trigger rather than process-local memory.

## Recommended next steps

- Add a real Razorpay Checkout modal on the billing page
- Add CSV import for customer onboarding
- Add template-based WhatsApp messages
- Add audit logs and role-based access if you expand beyond single-owner SMB teams
