# Flooring website

Next.js site with a Supabase-backed content manager at `/admin`.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without Supabase configured, the site shows the
built-in content from `lib/content.ts` and `lib/site.ts`.

## Content management (Supabase)

All website copy, images, services, projects, testimonials, FAQs, industries, process steps, values,
page headers, contact details and social links are editable at **`/admin`**. Saving publishes the
change immediately.

Whole sections (for example Testimonials) can be switched off under **Page sections**. A hidden
section disappears from every page it appears on, and its content is kept for when it is switched
back on. Testimonials starts hidden.

### One-time setup

1. **Create a Supabase project** at [supabase.com](https://supabase.com).
2. **Create the tables.** In the Supabase dashboard, open **SQL Editor** and run, in order:
   - every file in `supabase/migrations/`, oldest first (tables, security rules, the `media` image bucket, and later additions such as process step images)
   - `supabase/seed.sql` (loads the site's current content; run it once only)

   When a new migration file is added later, run just that file.

   With the Supabase CLI you can instead run `supabase link` and then `supabase db push`, and run the seed file from the SQL editor.
3. **Connect the site.** Copy `.env.example` to `.env.local` and fill in the values from
   **Project Settings → API** (the project URL and the publishable / anon key). Restart `npm run dev`.
   Add the same two variables to your hosting provider's environment settings.
4. **Create an admin account.**
   - Dashboard → **Authentication → Users → Add user**. Enter an email and password and tick
     *Auto confirm user*.
   - Then grant admin access in the **SQL Editor**:
     ```sql
     insert into public.admins (user_id)
     select id from auth.users where email = 'you@example.com';
     ```
   - Recommended: turn off public sign-ups under **Authentication → Sign In / Providers**. Only users in the `admins` table can edit content, but there is no reason to let others create accounts.
5. Sign in at `/admin/login`.

### How it works

| Piece | Where |
| --- | --- |
| Database schema and security rules | `supabase/migrations/` |
| What's editable, and the form for each type | `lib/cms/schema.ts` |
| Loading content for the site (cached) | `lib/cms/content.ts` (`getSiteContent()`) |
| Admin pages | `app/admin/` |
| Save, delete and reorder actions | `app/admin/actions.ts` |
| Session refresh and login redirect | `proxy.ts` |

- **Security:** anyone can read content, and only users listed in `public.admins` can change it. The
  database enforces this with row level security, so it holds even when someone calls the Supabase API
  directly. The admin pages and server actions check it as well.
- **Caching:** the public pages are prerendered from a cached `getSiteContent()`. Saving in the admin
  expires that cache (`updateTag("cms")`), so visitors see the change on their next page load. Edits
  made directly in the Supabase table editor appear within an hour.
- **Images** uploaded in the admin go to the public `media` storage bucket (max 10 MB). You can also
  type a path to a file in `public/`, such as `/images/hero.jpg`.
- **Fallback:** if Supabase can't be reached, the site serves the built-in content instead of
  failing, and tries the database again a few minutes later.

### Adding a new editable field

1. Add the column in a new migration in `supabase/migrations/`.
2. Add the field to the collection in `lib/cms/schema.ts` (this adds it to the admin form).
3. Map it in `lib/cms/content.ts` and use it in the component.
