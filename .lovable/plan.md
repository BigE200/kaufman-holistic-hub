## Goal

Get the site fully working on the new Lovable Cloud backend with a clean slate. Abandon the old `acjdrqktwmytboxdyejh` (Dr-Kaufman) Supabase project and the EKMD project you created. The two downloaded backup files won't be used — you can keep them archived locally as a safety net but nothing will be imported.

## What gets built

1. **Recreate the two database tables** the site needs, on the new Cloud backend, with safe Row Level Security from the start:
   - `kaufman_contact_submissions` — name, email, phone, company, message, inquiry_type, status. Public can INSERT only (contact form). No public SELECT. Only authenticated admins can read.
   - `kaufman_newsletter_subscribers` — email, name, source, status, subscribed_at, unsubscribed_at. Public can INSERT only. No public SELECT. Only authenticated admins can read.
   - A `user_roles` table + `has_role()` security-definer function so "admin" reads are gated properly (matches the security pattern your previous migrations were moving toward).

2. **Redeploy the three edge functions** that already exist in `supabase/functions/` against the new backend:
   - `contact-submission`
   - `newsletter-signup`
   - `ai-chat`
   These auto-deploy — no manual step from you.

3. **Fix the API wiring** so the frontend talks to the new backend correctly:
   - `NewsletterForm.tsx` currently posts to `/api/v1/newsletter-signup` (a dev-only Vite proxy that breaks in production). Switch it to `supabase.functions.invoke('newsletter-signup', …)` like `useChat` already does for `ai-chat`.
   - Verify `ContactForm.tsx` uses `supabase.functions.invoke` the same way (will adjust if not).
   - Delete the stale `public/_redirects` line pointing at the old project ref.
   - Remove the unused `src/lib/supabase.ts` and `src/lib/api.ts` (they reference `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` env vars that no longer exist and just cause confusion). Everything should import from `src/integrations/supabase/client.ts`.

4. **Confirm the `ANTHROPIC_API_KEY` secret** is still set on the new backend (it shows up in the secrets list, so AI chat should work immediately).

## What you need to do manually (outside Lovable)

- In your Supabase account at supabase.com, **delete** the old `acjdrqktwmytboxdyejh` (Dr-Kaufman) project and the **EKMD** project. Neither is connected to this app anymore. Lovable Cloud manages the new backend for you — you won't need to log into Supabase directly for normal work.
- Keep the two downloaded files (`db_cluster…backup` and `…storage.zip`) on your computer for a couple of weeks as a just-in-case archive, then delete them.

## What you do *not* get back

- Any historical contact form submissions or newsletter subscribers from the old project. You confirmed that's fine.
- Any files that were in old Storage buckets (the site doesn't appear to read from Storage, so this should be invisible to visitors).

## Technical notes

- Migrations will use the standard `user_roles` + `app_role` enum + `has_role()` security-definer pattern, the same approach your earlier security-fix migrations used. No role data is stored on profile rows.
- Edge functions already use the correct `SUPABASE_URL` / `SUPABASE_ANON_KEY` env vars injected by the platform, so no changes needed inside their code.
- After tables exist, I'll run the Supabase linter and fix anything it flags.

## Out of scope (ask separately if you want them)

- Building an admin login UI to actually view submitted contact/newsletter entries (right now they'd only be visible via the backend dashboard).
- Importing any rows from the backup file.
- Setting up custom email sending for contact form notifications.
