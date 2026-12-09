# First administrator setup

The application uses Supabase Auth with invitation-only access. Keep public sign-up disabled.

## 1. Invite the first administrator

1. Open the Supabase project: https://supabase.com/dashboard/project/vomoxpelspeenktqyaew
2. Go to Authentication → Users → Invite user.
3. Invite the Raya administrator using their company email.
4. The migration `202612090004_auth_bootstrap_policy_cleanup` automatically creates a profile with the least-privileged `viewer` role.

## 2. Promote that invited user to admin

After the invitation is accepted (so the user exists in Authentication → Users), open SQL Editor and run the following statement after replacing the email with the exact invited company email:

```sql
update public.profiles
set role = 'admin', is_active = true, full_name = 'Raya Administrator'
where id = (
  select id from auth.users
  where lower(email) = lower('admin@your-company-domain.com')
);
```

Verify exactly one row was updated. Do not run this with a shared or personal email address.

## 3. Invite the rest of the team

Invite each employee through Authentication → Users. The trigger creates their profile as an active `viewer`. An administrator can then assign `manager`, `engineer`, or `viewer` from the Team module when user management is enabled.

## 4. Security rules

- Public self-registration must remain disabled.
- Never put a Supabase service-role key in GitHub, Vercel public variables, or browser code.
- Only the publishable key belongs in `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Keep the project and GitHub repository private for internal bank operations.
- Do not enter real bank IPs, credentials, license files, or production details until access and retention policies are approved.

## Current implementation note

Database schema, RLS, private knowledge storage bucket, audit triggers, task/ticket history, notifications, and invited-user profile bootstrap are installed. The full CRUD workflows and administrator-facing user invitation UI are still being completed; invitations currently happen in the Supabase dashboard.
