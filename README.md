# Spendee Finance Tracker

Production-oriented React, TypeScript, Vite, Tailwind, and Supabase finance dashboard.

## Requirements

- Node.js 22+
- npm
- A Supabase project with email/password auth and Google OAuth configured

## Environment

Copy `.env.example` to `.env` and fill in your Supabase project values:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

In Supabase Auth settings, add your deployed domain to the allowed redirect URLs. Google OAuth and email confirmation redirects use the current site origin.

## Supabase Database

Run the SQL in `backend/supabase/schema.sql` in the Supabase SQL editor. It creates:

- `transactions`
- `budgets`
- `bills`

Each table has row-level security enabled and policies that restrict records to the signed-in user.

The dashboard expects those tables to exist before transactions, budgets, and bills can be saved.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run check
npm run preview
```

`npm run check` is the production gate: it runs linting and a typed production build.

## Deploy

Build command:

```bash
npm run build
```

Publish directory:

```bash
dist
```

Because this is a single-page app, configure your host to serve `index.html` for unknown routes such as `/dashboard`, `/login`, `/terms`, and `/privacy`.
