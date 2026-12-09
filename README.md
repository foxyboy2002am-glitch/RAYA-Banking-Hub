# RAYA | Banking Operations Hub

Internal operations workspace for Raya Banking Solutions.

## Scope
- Egyptian bank directory and bank workspaces
- Tasks, ownership, due dates, comments and activity history
- DN support tickets and escalation tracking
- Product/version inventory (Vynamic View, Vynamic Cash Management, ProAgent)
- Servers and environments (Production/UAT), license dates and reminders
- Fixes, deployments, test outcomes and knowledge base
- Team roles, permissions and operational reports

## Stack
- Next.js App Router + TypeScript
- Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- Vercel

## Local setup
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and fill in your own Supabase project values.
3. Run `npm install`.
4. Run `npm run dev`.

## Security
This repository must contain source code and synthetic/demo data only. Never commit bank customer data, production IPs/hostnames, credentials, license keys, logs, dumps, or internal documents. Keep secrets in environment variables and enforce access using Supabase RLS.

## Initial implementation
The first milestone provides the navigation shell, operational dashboard, sample bank/task/ticket views and database schema foundation. Replace demo data with authenticated Supabase queries before production use.
