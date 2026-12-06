# Growth Path: a free digital marketing course for beginners

A dark, cozy course website that teaches complete beginners how to become a digital marketer.
Short lessons, quizzes with XP, progress tracking, user accounts, portfolio projects and a career path.

- **One path from beginner to expert** (18 modules, grouped by `level` in `content/course.mjs`): Beginner (modules 1-5: foundations, SEO, Google Ads, GA4, ad channels), Intermediate (6-11: CRO, content, social, email, media planning, programmatic), Expert (12-17: measurement and attribution, advanced paid media, advanced SEO, experimentation, strategy, capstone) and Career (18). Expert modules marked `soon` show their outline until written. Every module ends with a portfolio project.
- Interactive lesson widgets live in `assets/js/app.js`: metrics-calculator, utm-builder, serp-preview, ab-test, attribution-compare, lift-test, response-curve, ltv-calculator, ad-auction, budget-allocator, cwv-grader, sample-size, unit-economics. Use them in a lesson with `<div data-widget="..."></div>`. Practice scenarios use `<div class="scenario">` with a `<details>` answer.
- **Interactive tools inside lessons**: a campaign metrics calculator, a UTM link builder, a Google result (title and meta description) preview and an A/B test significance calculator.
- **Extra pages**: course map, career path (roles, free certifications, portfolio ideas), recommended tools (ready for affiliate links), account, about, privacy.

The site name "Growth Path" is a placeholder. Change it in `site.config.mjs`.

---

## 1. See it on your computer (optional)

You need [Node.js](https://nodejs.org) 20 or newer. Then, in this folder:

```bash
npm run dev
```

Open http://localhost:8080. There is nothing to install: the build script has no dependencies.

## 2. Put it online with GitHub Pages (free)

1. Merge the pull request into `main`.
2. On GitHub, open the repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Go to the **Actions** tab. The "Deploy site to GitHub Pages" workflow runs on every push to `main`. If it ran before step 3 and failed, click it and choose **Re-run all jobs**.
5. Your site appears at `https://<your-username>.github.io/Digital-Marketing-Course/` (lowercase username).

Every time you change something on `main`, the site rebuilds by itself in about a minute.

## 3. Turn on accounts, progress sync and the newsletter (free, about 10 minutes)

Without this step the site still works: quizzes, XP and progress are saved in each visitor's browser, and the account page says accounts are coming soon. To turn on real accounts:

1. Create a free account at [supabase.com](https://supabase.com) and click **New project**. Pick a region close to your visitors (for Sweden: an EU region such as Stockholm or Frankfurt). Save the database password somewhere safe.
2. When the project is ready, open **SQL Editor → New query**, paste everything from [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. This creates the `progress` and `subscribers` tables and the security rules.
3. Open **Project Settings → API Keys** (or the **Connect** button). Copy:
   - the **Project URL** (looks like `https://abcdefgh.supabase.co`)
   - the **publishable key** (starts with `sb_publishable_`). If you only see "anon" and "service_role" keys, use the **anon** key.
   - ⚠️ Never use the **secret** or **service_role** key on the website.
4. Paste both into [`assets/js/config.js`](assets/js/config.js) and commit the change to `main`.
5. In Supabase, go to **Authentication → URL Configuration**:
   - **Site URL**: your live address, e.g. `https://<your-username>.github.io/Digital-Marketing-Course/`
   - **Redirect URLs**: add `https://<your-username>.github.io/Digital-Marketing-Course/account/` (and `http://localhost:8080/account/` for testing).
6. Optional but recommended before you get real traffic: Supabase's built-in email sender is only meant for testing and sends a few emails per hour. Under **Authentication → Emails → SMTP Settings**, connect a free email service such as Brevo or Resend so confirmation and password emails always arrive.

That's it. Visitors can now create accounts, and their progress follows them across devices.
Newsletter signups appear in **Table Editor → subscribers**. You can export them as CSV and import them into an email tool (MailerLite, Brevo) when you start sending.

### Newsletter gate

Module 1 is free for everyone. Lessons in every other module show a preview, then ask for a newsletter signup (or a sign-in) to keep reading. The full lesson text stays in the page, so Google can still index it, and the page tells Google it is gated content, as Google recommends. The gate switches on by itself once Supabase is connected (step 3), because emails need somewhere to be stored. To change which modules are free, edit `freeModules` in `site.config.mjs`.

### Glossary, cheat sheets, final exam and certificate

- **Glossary** (`/glossary/`, from [`content/glossary.mjs`](content/glossary.mjs)) is free for everyone and good for search traffic.
- **Cheat sheets** (`/cheat-sheets/`, from [`content/cheat-sheets.mjs`](content/cheat-sheets.mjs)) use the same newsletter gate as lessons. Add `"cheat-sheets"` to `freeModules` to open them to everyone.
- **Final exam** (`/exam/`, from [`content/exam.mjs`](content/exam.mjs)): each sitting draws 40 random questions from the bank, 60 minutes, 80% to pass. Learners must be signed in; the result is saved in the `progress` table under the id `exam/final`, so no database change is needed. Passing gives 500 XP.
- **Certificate** (`/certificate/`): drawn in the browser from the saved result, with the learner's name, date, score and a certificate number derived from their account. It can be printed or saved as PDF, and has an "Add to LinkedIn" button.

### Charging for the exam (not set up yet)

The exam is designed to be paid, but no payment provider is connected. The `exam` block in `site.config.mjs` controls what visitors see:

- `access: "early-access"` (current): anyone with a free account can take the exam, with a notice that it will cost `price` later.
- `access: "locked"`: shows the price and a "payments open soon" newsletter form; nobody can start the exam.
- `paymentLive: true`: reserved for when a provider is connected. The simplest route later is Stripe Payment Links plus a small Supabase function that marks the account as paid; the exam page would then check that flag instead of showing the notices.

## 4. Adding lessons and modules

- Course structure lives in [`content/course.mjs`](content/course.mjs).
- Each lesson is a file in `content/lessons/<module>/<lesson>.mjs` with a title, description, reading time, HTML body and quiz.
- To publish a module: write its lesson files, list their slugs in `lessons`, change `status` to `"live"` and remove `outline`.
- Lesson building blocks: `<div class="callout key|tip|try|warn">`, `<div class="grid-cards">` with `mini-card`s, tables inside `<div class="table-wrap">`, and `<div class="project-box">` for projects.

## 5. Growing and making money

The plan this version is built for:

1. **Free lessons bring search traffic.** Every lesson is its own page with a clear title, description, structured data and a sitemap, so Google can index it. Publishing a new module regularly is the single biggest growth lever.
2. **Email list from day one.** Signup forms are on the home page, every lesson, coming-soon modules and the footer. An email list is the audience you own.
3. **Affiliate links.** The tools page ([`content/tools.mjs`](content/tools.mjs)) lists tools learners need. Join affiliate programmes (many SEO, email and website tools have them), swap in your links and set `affiliate: true`.
4. **The paid certificate exam.** The exam and certificate are built; once traffic is steady, connect a payment provider (see "Charging for the exam" above) and switch it on. Later extras could be graded projects with feedback or live sessions.
5. **Ads last, if at all.** Display ads pay little at low traffic and make a learning site feel cheap.

Next steps that help growth: submit the sitemap in Google Search Console, set up privacy-friendly analytics, get a custom domain, write Module 2 (SEO), and share lessons on LinkedIn and Reddit communities for beginners.

## Project layout

```
build.mjs              builds the site into _site/
site.config.mjs        site name, tagline, address
content/course.mjs     all modules and lesson order
content/lessons/       lesson text and quizzes
content/tools.mjs      tools page and affiliate links
src/layout.mjs         page template (header, footer)
assets/css/style.css   the dark theme
assets/js/app.js       quizzes, XP, progress, accounts, newsletter
assets/js/config.js    Supabase keys
assets/vendor/         Supabase browser library (MIT licence)
supabase/schema.sql    database tables and security rules
.github/workflows/     automatic deploy to GitHub Pages
```
