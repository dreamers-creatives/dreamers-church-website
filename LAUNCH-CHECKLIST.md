# Launch checklist: moving dreamerschurch.com from Framer to Vercel

Steps marked **[PASTOR'S YES]** must not happen until Pastor Poncho says yes
in his own words. Everything else is preparation that changes nothing the
public can see.

The old Framer site stays live and untouched until step 5, and stays
available for two weeks after it (step 8), so we can switch back at any time.

## 0. Before starting (already done, December 2026)

- [x] Site builds (128 pages) and every live URL from the Framer sitemaps
      exists at the same path (63 English, 64 Spanish).
- [x] No broken internal links; every page has a title, description,
      canonical link and English/Spanish language links.
- [x] Nothing loads from Framer's or SnapPages' servers.
- [x] Tracking (Google Analytics, Google Ads, Meta, TikTok, OpenAI) matches
      the live site exactly.
- [x] Checked on a phone-sized and a desktop-sized screen.
- [x] Senior code review.
- [ ] A Spanish-speaking staff member reads the Spanish pages
      (see `TRANSLATION-NOTES.md`). Can happen before or after launch.

## 1. Code on GitHub **[PASTOR'S YES]** (creates a new repository)

1. In the `dreamers-creatives` GitHub organization, create a **private**
   repository named `church-website`. Check first that it does not already
   exist; do not create a duplicate.
2. Push the `main` branch of the `site` folder (that folder is the git
   repository; the `capture` folder next to it is not part of it).
3. Confirm no key files or `.env` files are in the repository.

## 2. Vercel project in the church's Pro account **[PASTOR'S YES]** (new project in a paid account)

1. In the church's Vercel Pro team (not a personal account), add a new
   project from the `dreamers-creatives/church-website` repository.
2. Settings: Framework "Astro", root directory the repository root, build command
   `npm run build`, output folder `dist`, Node.js 24.x.
3. No environment variables or secrets are needed.
4. Do NOT add the domain yet.

## 3. Check the preview URL (no approval needed)

Vercel gives a private address like `church-website-xxxx.vercel.app`.

1. Open the home page, /visit, /give, /events, /college, /es, /es/visit,
   /es/give and two blog posts, on a phone and on a computer.
2. `/card` must forward to the Square payment page; `/es/card` must show
   the short Spanish page (as live).
3. Old-style addresses must still work: `/beliefs.html` and `/es/` should
   land on `/beliefs` and `/es`; a blog post whose address has an apostrophe
   or brackets must open in both languages.
4. The "Send us a message" form (VisitorReach) and the college info packet
   form load and can be scrolled on a phone. Do NOT submit them here: the
   preview has the live tracking, so a test entry counts as a real ad
   conversion (Meta "Lead", OpenAI) and lands in VisitorReach. Form tests
   happen once, in step 7.
5. Give page: the giving buttons open the same giving pages as today. Do
   NOT make a test gift.
6. Share the preview link with Pastor Poncho to look through.

## 4. Pastor signs off on the new site **[PASTOR'S YES]** (first launch)

Pastor Poncho looks at the preview and says yes to going live.

## 5. Domain and DNS cutover **[PASTOR'S YES]** (domain/DNS)

Do this on a weekday morning, not a Saturday or Sunday.

1. Before changing anything, take screenshots of every DNS record at the
   domain's current DNS provider, especially the **MX records** (email) and
   any TXT records (email verification, Google, Meta, etc.).
2. A day before, lower the TTL of the website records (not MX) to about
   5 minutes, so a switch back takes effect quickly.
3. In Vercel, add `dreamerschurch.com` and `www.dreamerschurch.com` to the
   project. Vercel shows the exact records it needs.
4. At the DNS provider, change ONLY the website records Vercel asks for
   (usually the `A` record for `dreamerschurch.com` and the `CNAME` for
   `www`). **Do not touch MX records or email TXT records.** Email must keep
   working.
5. In Framer, remove the custom domain from the Framer project only after
   Vercel shows the domain as working (or as Vercel's instructions say).
   Do not delete the Framer project.
6. Wait for Vercel to show "Valid configuration" and a security certificate.
7. Check: https://dreamerschurch.com, https://www.dreamerschurch.com, /es,
   /card, and send a test email to a church address to confirm email still
   arrives.

## 6. Google Search Console (no approval needed if the church already has access)

1. In Search Console for dreamerschurch.com, submit
   `https://dreamerschurch.com/sitemap.xml`.
2. Use "URL inspection" on the home page and /es and request indexing.
3. Check "Pages" over the next 1-2 weeks for new errors.

## 7. Test the forms and tracking on the live domain

1. **[PASTOR'S YES]** (forms; a test entry is recorded as a real ad
   conversion and reaches VisitorReach) Contact form and college info
   packet: confirm one clearly marked test
   submission reaches VisitorReach (coordinate with them), then ask them to
   delete it.
2. In Google Analytics "Realtime", confirm visits appear.
3. Ask whoever manages Google Ads and Meta ads to confirm conversions still
   register. Note: the college "Request info packet" button now opens the
   VisitorReach form, so it no longer counts as a college conversion in
   Google Ads (the "Apply" links still do).

## 8. Keep Framer for two weeks

Keep the Framer project and plan (unchanged) for two weeks after launch. To
switch back, point the DNS records from step 5.4 back to Framer's values
(from the screenshots). After two weeks with no problems, Pastor Poncho
decides whether to cancel the Framer plan **[PASTOR'S YES]** (changes a
paid plan).

## Before launch day, small items to decide

- Events are updated by hand (as on Framer): move finished events to "past"
  in `src/data/events.ts` before launch.
- Privacy policy: it names Google Analytics, Meta, TikTok and OpenAI but not
  Google Ads conversion tracking (same as live). Pastor to decide whether to
  add one line. **[PASTOR'S YES]** (form/privacy wording)
