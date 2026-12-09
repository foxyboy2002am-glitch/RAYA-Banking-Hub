# Implementation roadmap

## Foundation
- Next.js App Router and TypeScript application shell
- Dashboard demo views for banks, tasks, DN tickets and products
- Supabase browser/server SSR clients and session proxy
- Password sign-in, OAuth callback handler and sign-out endpoint
- Initial relational schema and deny-by-default RLS baseline

## Remaining production milestones
1. Provision a dedicated Supabase project for this hub. Do not reuse a project belonging to another application.
2. Apply migrations and verify RLS with admin, manager, engineer and viewer accounts.
3. Add invitation-only user provisioning and admin role management.
4. Replace demo arrays with authenticated database queries and CRUD forms.
5. Add secure Storage buckets and per-bank document permissions.
6. Add audit events for create/update/delete, comments, assignments and ticket history.
7. Add email notifications for expiring licenses and overdue tasks.
8. Add import/export, CSV/PDF reports, filters, pagination and global search.
9. Configure Vercel production/preview environments and CI secrets.
10. Perform security review, dependency audit, backup/restore test and UAT sign-off.

## Environment
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

Never expose a Supabase secret/service-role key in a browser bundle. Use user-scoped clients and RLS.