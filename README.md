# Gabriel S. Popat Rooney — Huon Gulf Awareness Site

## What's in this folder
- `index.html` — the main campaign site (hero, about, platform, gallery, feedback/reviews)
- `voice-upload.html` — standalone passkey-gated voice message upload page (code: `777`)
- `css/style.css`, `js/script.js` — styling and behaviour
- `images/gabriel-rooney.jpg` — Gabriel's profile photo (already in place)
- `images/team-pasin-crop.jpg` — the "Team PASIN" radiating-circles artwork, blended into the PASIN section in brand colours
- `images/hero/` — put real Huon Gulf photos here (see below)
- `images/gallery/` — put real gallery photos here (see below)
- `netlify.toml` — Netlify build/publish config

## 1. Deploy to Netlify

**Option A — GitHub (recommended, gives you auto-deploys on every push):**
1. Create a new empty repository on GitHub.
2. Extract this zip and push its contents to that repo (the zip is already structured with files at the repo root — no extra nested folder).
3. In Netlify: "Add new site" → "Import an existing project" → connect the GitHub repo. Netlify will pick up `netlify.toml` automatically.

**Option B — Drag-and-drop (fastest, no Git needed):**
1. Go to https://app.netlify.com/drop
2. Drag the extracted folder onto the page.
3. Netlify gives you a live URL immediately (e.g. `random-name-123.netlify.app`).

## 2. Content you MUST edit before publishing
Every `[Editable — ...]` placeholder in `index.html` needs to be replaced with real content:
- Gabriel's own bio, background and reasons for standing (About section)
- The six platform "planks" — replace with Gabriel's actual, specific commitments. Specific promises build more trust than vague ones.
- Footer authorisation line, contact email, phone, and campaign office address — PNG election material generally requires a clear "authorised by" line; confirm current requirements with the PNG Electoral Commission before publishing.
- Sample reviews in the Feedback section — replace with real, approved submissions once you have them.

## 3. Adding real photos of Huon Gulf
No stock photos are hard-baked into this site — that was a deliberate choice, since it's better for a real district to be shown in real, correctly-licensed photos.
- Drop up to 4 photos into `images/hero/` named exactly `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`, `hero-4.jpg`. The homepage automatically upgrades from its gradient placeholders to your real photos — no code changes needed.
- Drop 3 photos into `images/gallery/` named `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg` for the "Our District" section.
- Good subjects: Salamaua headland, Lae harbour, local markets, gardens/cocoa, community events — anything that shows the district positively and truthfully.

## 4. How the feedback/reviews section works
The feedback form uses **Netlify Forms**, which is built into any Netlify-hosted static site — no backend needed:
- Once deployed, submissions appear automatically under your Netlify site's **Forms** tab.
- To publish a submission as a public review, copy its text into a new `.review-card` block in `index.html` (copy the existing sample block as a template) — this keeps you in control of what's shown publicly and lets you screen out abuse or defamatory content before anything goes live.
- If you'd rather reviews go live automatically without your review, that needs a small backend (e.g. a Netlify Function + database) — let me know if you want that built out.

## 5. The voice upload page (`voice-upload.html`)
This is a **separate, standalone page** — link to it from wherever you want (e.g. add a nav link, or share the URL directly like `yoursite.netlify.app/voice-upload.html`).

Important limitations to know about:
- The access code (`777`) is checked in the browser only. Anyone who views the page source can see it, and it does not encrypt or protect the file in any way — treat it as a light deterrent against casual/spam submissions, not real security.
- **Right now, submitting a file just shows a confirmation message — no file is actually sent anywhere.** To actually receive voice messages you need to wire it up to a real destination. Options, roughly easiest to most involved:
  - A Netlify Function that forwards the file to an email or storage bucket
  - A form service (e.g. Formspree, Uploadcare) that accepts file uploads
  - A cloud storage bucket (S3, Cloudinary, etc.) with a signed upload URL
  
  Tell me which you'd prefer and I'll wire it in — this needs a small piece of backend logic since plain static hosting can't receive files by itself.

## 6. Suggested next steps
- Confirm PNG Electoral Commission requirements for candidate websites/campaign material (authorisation statements, imagery rules, etc.)
- Decide on the file-upload backend for the voice portal (see §5)
- Gather and add real photography
- Fill in the platform planks with Gabriel's actual positions
