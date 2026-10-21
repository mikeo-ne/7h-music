# 7H Music Group — Website

The official site for **7H Music Group** — a Kampala-based record label offering distribution, publishing, management, booking and marketing.

A pure static site: plain **HTML + CSS + vanilla JS**. No build step, no frameworks, no dependencies.

## Structure

```
index.html      ← the home page (roster, music, services, news, blog teaser, contact)
blog.html       ← the blog: industry news, filters, artist guides (served at /blog)
styles.css      ← ONE stylesheet shared by index.html and blog.html
404.html        ← branded 404 page (served automatically by Vercel)
favicon.svg     ← tab icon (vector)
favicon.png     ← tab icon (180px fallback / Apple touch icon)
images/         ← photos, artist press shots, release cover art, service photos
vercel.json     ← Vercel config (clean URLs)
```

## Run locally

Any static file server works, e.g.:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy (GitHub → Vercel)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo.
3. Framework preset: **Other** (no build command).
   - **Build command:** leave blank
   - **Output directory:** `.` (root)
4. Click **Deploy**. Every push to `main` auto-deploys.

Notes:
- `vercel.json` enables **clean URLs** and Vercel automatically serves **`404.html`** with a proper 404 status.
- The Spotify embeds and external links work in the deployed site (iframes are only blocked inside in-app/sandboxed previews, not a real browser).

## Editing

- **Roster / releases / links:** all content is in `index.html` — each artist, release and link is clearly marked.
- **Artist photos:** `images/artist-*.jpg` — replace a file with a real press photo of the same name (portrait orientation works best).
  `artist-mike-1ne.jpg` is the photo Mike 1ne supplied, cropped to a 4:5 portrait (the Instagram mute icon is cropped out).
  `artist-smokie-cee.jpg` is currently the *Island Kiss* single artwork (his official profile image on Spotify, Apple Music and TikTok),
  cropped 4:5 — replace it with a real portrait (same filename, 4:5, at least 640×800) once he supplies one.
- **Cover art:** `images/cover-*.jpg`.
- Roster & social handles: Spotify, Apple Music, Instagram, TikTok and YouTube links live inline next to each artist.
- **Mike 1ne (in-house producer & engineer):** roster row 03, three cards in *Fresh Out* (EP *Love Look What You Made Me Do*,
  single *Dance Di Night Away*, and his feature on Tungi's *Siteesa* — marked "Feature" and linked at track level), a Spotify
  player in *Now Playing*, and a footer column. He is **not** counted in the "Signed Artists" stat (that counts Baranga,
  Mr Fallback and Smokie Cee = 3); he has his own "In-House Producer" stat instead.
  Spotify artist `4DA5LBW4NWzVLcVSOrBLsI` · Apple Music artist `1840503931` · Instagram `@mike.1ne_` · TikTok `@mike.1ne_`.
  The footer's YouTube link is his auto-generated *Topic* channel — replace it with his own channel URL if he starts one.
- **Smokie Cee:** roster row 04, two cards in *Fresh Out* (his single *Island Kiss* ft. Baranga, and Baranga's single *Confirm*,
  which is co-billed to him), a Spotify player for *Island Kiss* in *Now Playing*, a footer column and a ticker line.
  Counted in "Signed Artists". Spotify artist `1sdWhxn7YxWfsDIEUCwRwt` · Apple Music artist `1798636079` ·
  TikTok `@smokie_ceee` · YouTube `@smokie_cee`. No Instagram link yet — none could be verified.
  Spotify also has an empty duplicate profile (`4w8cimov72F0F1kefN5klH`) credited on *Confirm*; his distributor can merge the two.
- **Label social links** (footer, and *Contact → Follow 7H*): Instagram `@7hmusicgroup`, X `@7hmusicgroup`, YouTube `@7hmusicgroup`
  (carries the official 7H logo) and SoundCloud `7h-music-group` (Kampala, UG). The YouTube channel and SoundCloud profile have no uploads yet.
  Each is a round icon `<a>` inside a `.socials` block — copy one to add WhatsApp (`https://wa.me/<number>`), TikTok or LinkedIn
  once those exist, and keep the footer and the Contact copy in sync. Links are stored without share/tracking parameters.
- **News** (`#news`): six cards, newest first — Smokie Cee joins, Meet Mike 1ne, Demos open, then Baranga's album, Mr Fallback's *Kiwatto* and
  *Badman*. A card with `data-spotify` opens that link; the demos card is a plain `<a href="#contact">`. Keep the count a multiple of 3 so the grid ends on a full row.
- **Now Playing players** are 352 px tall (Spotify's standard large embed) so every card lines up. The grid is 2 × 2; add an artist
  by copying a `.listen-card` (an odd count automatically stretches the last card across the row).

## Services section

`#services` ("One House, Every Service") holds six photo cards — Records, Distribution, Publishing, Management, Booking & Live,
Promotion & Marketing — each with a one-line description and four bullet points, followed by the *Create / Develop / Elevate*
band (the tagline from the official 7H logo). To change a service, edit its `<a class="div-card">`; to add one, copy a card
and add a 768 × 1376 photo in `images/` (keep the count a multiple of 3 so the grid ends on a full row).
The contact form's topic list also has matching options (distribution, publishing, management, booking, marketing).

## Blog

`blog.html` is the industry-news blog (the home page shows three stories in *From the Blog*).

- **Each story** is an `<article class="post" data-cat="…">` with a category chip, date, headline, a short **original** summary,
  a *Why it matters* line and **Source** links to the publications it is based on. Do not paste article text — summarise and link.
- **Filters** use the words in `data-cat` (`streaming`, `distribution`, `publishing`, `africa`, `live`; a story can have several).
  New stories go at the top; update the story count in the page only if you change the markup (it is computed in the browser).
- **Guides** are the four accordion items (`<details class="guide">`) — evergreen explainers on distribution, publishing, booking and
  release marketing. They contain no label terms or fees on purpose.
- Stories were written on 21 Oct 2026 from reporting by Music Ally, Music Business Worldwide, TechCrunch, The Verge, IFPI, Nile Post, URSB,
  allAfrica, Sqoop, Capital FM Africa, Tech-ish and Financial Fortune Media. Figures are quoted as reported on the date shown.
- `blog.html` has its own copy of the header, footer and a few lines of JavaScript (menu, filters, reveal). Keep the header links and the
  footer in sync with `index.html` when you change them there.

## Contacts

- **General / Demos / Press & Booking:** 7hmusicgroupug@gmail.com
- **Producer / Studio (Mike 1ne):** mikeonerecords@gmail.com

## Contact form + demo uploads → FormSubmit

The contact form (with **demo file upload**) uses [FormSubmit](https://formsubmit.co) — free,
no signup, attachments arrive by email. Every topic goes to one inbox, set by `FORM_EMAIL` in
`index.html` (currently **7hmusicgroupug@gmail.com**).

**One-time activation (required):** the first submission to an address triggers a FormSubmit
email with an **"Activate Form"** button. Click it once in that inbox (check Spam/Promotions) —
after that every submission, including the attached demo, is delivered. If you ever change
`FORM_EMAIL` (and the `action` on the `<form>`), the new inbox needs activating the same way.

- Attachments: the file field is named `attachment` (FormSubmit's convention). Limit is 10 MB per
  submission; the form blocks files over 9 MB and tells the sender to share a Drive / SoundCloud link.
- FormSubmit replies HTTP 200 even when it refuses a message (e.g. inbox not activated), so the
  script reads `success` from the JSON body. On any failure the visitor sees a clickable email fallback.
- Spam: `_honey` honeypot field; the sender's email is set as Reply-To, subject includes the topic.
- Without JavaScript the form still posts natively to FormSubmit (their captcha page appears).
