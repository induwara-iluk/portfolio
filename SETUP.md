# Putting the portfolio online

The site runs on free tiers: **Supabase** stores the content and **Vercel** hosts the site.
It takes about 20 minutes. You create every account and password yourself.

## 1. Run it on your computer (optional)

```powershell
npm install
npm run dev
```

Open http://localhost:3000. Until Supabase is connected, the site shows the starter
content from `lib/content/seed.ts`, and http://localhost:3000/admin opens the editor in
**preview** mode (you can look around, but Save is disabled).

## 2. Add the portfolio to an existing Supabase project

Supabase's free plan allows 2 active projects, so the portfolio shares one you already have.
Use the **IlukPracticals** project: it's live, so its traffic also keeps the project awake.

Everything the portfolio creates is named `portfolio_…` (tables, function) or
`portfolio-media` (storage bucket). It never reads or changes IlukPracticals data.

1. Open the IlukPracticals project in Supabase → **SQL Editor → New query**.
2. Paste the whole of [`supabase/schema.sql`](supabase/schema.sql).
3. On the last line, replace `YOUR-EMAIL@example.com` with your admin email (see step 3),
   then click **Run**.

## 3. Create your admin login

The project's user list is shared with IlukPracticals. Use an email that isn't already a
user there. A Gmail alias works well: `induwarailukkumbura+admin@gmail.com` still arrives in
your normal inbox, but Supabase treats it as a separate user.

1. In Supabase, go to **Authentication → Users → Add user → Create new user**.
2. Enter that admin email, choose a password and tick **Auto Confirm User**.

**Do not** turn off "Allow new users to sign up": IlukPracticals needs it. That's fine for
the portfolio, because only emails in `portfolio_admins` can edit it. Other IlukPracticals
users who try `/admin` just see "This account isn't an admin."

## 4. Put the code on GitHub

1. Create an empty repository on GitHub, for example `portfolio` (private is fine).
2. In this folder:

```powershell
git add -A
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/induwara-iluk/portfolio.git
git push -u origin main
```

## 5. Deploy on Vercel

1. Sign up at https://vercel.com with your GitHub account.
2. **Add New → Project**, import the `portfolio` repository.
3. Under **Environment Variables**, add the two values from Supabase
   (**Project Settings → API**):
   - `NEXT_PUBLIC_SUPABASE_URL`: the Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the `anon` `public` key (never the `service_role` key)
   - `CRON_SECRET`: any long random string (optional, protects the keep-alive job)
4. Click **Deploy**. Your site is live at `https://<project-name>.vercel.app`.

To run locally against the real database, copy `.env.example` to `.env.local` and fill in
the same values.

## 6. Edit your site

Go to `https://<your-site>/admin`, sign in, and edit any section. **Save changes** updates
the live site within seconds. You can:

- Upload a profile photo, project images and a new CV PDF (stored in Supabase Storage).
- Add, reorder, hide or delete experience, projects, awards and more.
- Mark which projects are featured on the home page.
- Read and delete contact-form messages under **Messages**.

A section you have never saved keeps showing the starter content, so you can go section by
section.

## 7. Custom domain (optional)

Buy a domain (for example from Namecheap, Cloudflare or Porkbun), then in Vercel go to
**Project → Settings → Domains**, add it and follow the DNS instructions.

## Good to know

- **Shared free-tier limits:** IlukPracticals and the portfolio share 500 MB of database and
  1 GB of file storage. The portfolio uses well under 1 MB of database; keep uploaded images
  under about 1 MB each.
- **Want it separate later?** If you stop using one of your other Supabase projects, pause
  it in its settings; paused projects don't count toward the 2-project limit. Then create a
  new project, run the same `schema.sql`, and change the two keys in Vercel.

- **Keep-alive:** Supabase pauses free projects after a week with no activity.
  `vercel.json` schedules `/api/keepalive` daily, which prevents that.
- **Résumé button:** points to `public/cv.pdf` (your career-fair CV) until you upload a CV
  in the admin. That PDF includes your phone number.
- **Changing the design** (colours, layout, animations) is done in code: colours live at
  the top of `app/globals.css`.
