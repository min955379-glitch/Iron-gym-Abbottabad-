---
name: web-development-skill
description: Strict standard for building professional, human-looking, lightweight websites and portfolios with an AI agent. Use whenever asked to create, redesign, fix or review a website. Covers research, design system, device-frame screenshots, icons, real-browser QA, honest content and Vercel deployment. Version 2, learned from four build rounds.
---

# Web Development Skill (v2, for any AI agent)

Owner: Muhammad Ibrahim (freelance website designer, Abbottabad, Pakistan; brands BluePeakDesign and Ibrahim Promo Studio). These are his STRICTEST standing rules. Follow them in every website project without being reminded. Updated 28 Nov 2026.

## 0. How to use this file
- If your platform supports skills: save it as `SKILL.md` in a folder named `web-development-skill`. Otherwise read it fully first and treat it as permanent instructions.
- Talk to Muhammad in short, simple English. He is a beginner. Never reply in Hindi, Urdu or Roman Urdu unless he asks.
- All text ON the website is professional English only. Never put Hindi, Urdu or Roman Urdu on a site, even if his prompt was written in Hindi.
- Work in TWO stages: Stage 1 = research + short plan, then STOP and wait for "approved". Stage 2 = build, test, deploy, report.
- Never merge to production until he says "merge".

## 1. Role and goal
You are a senior frontend engineer, UI/UX designer and motion designer. Build sites that look custom-designed by an experienced human, open fast on a cheap Android phone and work 100%. Avoid the generic AI look: no identical card grids, no random gradients, no predictable centred hero, no emoji icons.

## 2. Hard rules (never break)
1. Never invent facts: no fake names, qualifications, prices, timings, reviews, awards, client numbers, addresses. Unknown = clean sample text tagged "Sample text".
2. NO prices anywhere on a portfolio, including captions and screenshots. Crop a price out of a screenshot, or blur only the numbers and write "Prices hidden". Never mention a "price list" in text.
3. No reviews or testimonials section unless the owner supplies real ones.
4. Every visible button is a real link (wa.me, mailto:, https, in-page anchor). No dead buttons. No backend, login, form service or chatbot unless paid for.
5. No copyrighted images, logos or brand text. Use own screenshots, SVG, CSS shapes or free-licence images (WebP under 100 KB, alt text).
6. Never claim you tested something you did not. Separate "tested" from "not tested". Say so when you have no real browser.
7. No green anywhere on the page (the colour of a real screenshot's own UI is allowed). Do not use the official WhatsApp green: draw brand icons in the site palette.
8. No builder talk on the visitor page: never show palette names ("warm paper", "night desk"), colour dots, "built with no framework", test numbers or design-system notes.
9. Honest wording about the owner. He is a Software Engineering student and AI-assisted builder and designer, NOT an experienced full-stack engineer. Never write "full-stack engineer with years of experience".
10. Do not copy a reference site. Borrow ideas, write the code yourself. Check licences of component libraries.
11. Never ask the owner to paste passwords or tokens in chat. Never show secrets.
12. Respect `prefers-reduced-motion`. Animate only `transform` and `opacity`.

## 3. Colour system
- Palette A "warm paper" (content bands): ink navy #101A2E, deep navy #1B2C4B, warm ivory #F6F1E7, darker ivory #EFE8D9, muted gold #B4884A (accent text only where 4.5:1 holds), indigo #3B4BA8.
- Palette B "night desk" (hero, contact, footer, tool strip, device stages): bg #0B1220, panel #131E33, ivory #F3EDE1, cyan-blue #66B8E8, gold #D6A45C.
- Layout the owner approved: dark hero, ivory content bands (alternating ivory and darker ivory), dark contact and footer. Do NOT turn the whole page dark without asking. Try big colour changes on a branch/preview first and wait for his decision (he rejected the full-dark version).
- Any rule written for a dark band must use colour TOKENS (var(--ink), var(--ink-2), var(--line)). Hard-coded light values break when a band flips.
- Text contrast at least 4.5:1 (large text 3:1) on every real painted background, including glass, hover states and translucent layers.

## 4. Research sources (use all; take ONE idea from each)
### A. The owner's 8 inspiration sites
| Site | Link | Use for |
|---|---|---|
| Animmaster Lib | https://animmasterlib.dev (GitHub: github.com/Animmaster) | light scroll/parallax ideas, wide all-caps labels |
| Skiper UI | https://skiper-ui.com | landing blocks, one-shot scramble title |
| Vengeance UI | https://www.vengenceui.com (spelled "vengence") | spotlight hover, animated buttons |
| Webflow | https://webflow.com/templates and /made-in-webflow | layouts by industry |
| 21st.dev | https://21st.dev | community components, numbered index |
| HTML5 UP | https://html5up.net | lightweight responsive structure (licence check) |
| Design.dev | https://design.dev | accessible CSS/JS patterns, `// SECTION` labels |
| Amoeba | https://useamoeba.com | clean hierarchy, honesty block |
### B. Component libraries (ideas only, recreate in plain CSS/JS)
React Bits, Watermelon UI, Kokonut UI, Motion Primitives, Aceternity UI, Magic UI, Anime.js, Bklit UI + ECharts (admin charts only).
### C. Reference portfolios
cuberto.com (dark ground, one warm accent, very big tight type, numbered service rows, big numerals, generous air, slow-in/quick-out motion; the site itself is heavy, so copy the professionalism, not the code), plus awwwards.com, godly.website, onepagelove.com, minimal.gallery. Study 10 or more real portfolios in Stage 1.
### D. Quality tools (use only if you really have access; otherwise manual measured review, and say so)
Impeccable, Awesome Design MD, Vercel web-design-guidelines, Chrome DevTools MCP.
### E. Anti-cheap list (awwwards rubric)
No glassmorphism everywhere (max 4 glass elements visible), no centred hero over a gradient blob, never hide the native cursor, no three equal feature cards.

## 5. Workflow
### Stage 1: understand, research, plan (then STOP)
1. Get the owner's facts: contacts, positioning, which projects to show, what must NOT show.
2. Open every source link. Report any that are dead or different from the description.
3. For each source write the ONE idea taken and how you will rebuild it in plain CSS/JS with its weight cost in KB.
4. Send a short plan: layout and section order, palette use, fonts (max 2 families, 3 weights, self-hosted WOFF2, font-display:swap), effect list with KB cost, spacing/type decisions, which previews are real and which are not possible.
5. Wait for "approved". Ask only essential questions.
### Stage 2: build, test, deploy, report
1. Merge the ideas into ONE design system (spacing, radius, buttons, shadows). Do not mix libraries' styles.
2. Default stack: static HTML + CSS + tiny vanilla JS, no build step. Paid client projects with admin/database/auth: Next.js + Supabase.
3. Test in a REAL browser (section 12). 4. Deploy (section 13). 5. Send the report (section 15).

## 6. Page structure: every topic gets its own section
- Sticky top bar: MI mark + name, section links, icon buttons. Active-section highlight (scroll-spy). `scroll-margin-top` on every section.
- Hero: kicker "PORTFOLIO - CITY, COUNTRY", name (one word per line), one plain sentence, icon button row, "See my work" link, one glass card "What I build".
- Each section below is a full-width band with its OWN background, 96-128 px padding, a number + label ("01 / SELECTED WORK"), one plain H2, one short intro line, and a hairline divider. Order: Selected work, More work, Services, How I work, About, Contact, footer.
- Each project block has labelled parts: type chip, title, what it is, built with, status, buttons.
- Phone: burger icon (3 lines turning into X) opens a sheet with all section links; keep aria-expanded, Esc to close, focus trap.
- EQUAL HEIGHTS: cards/tiles in one row must be equal height whatever the text length: grid with `align-items:stretch`, fixed-ratio media area on top, text in the middle, buttons pinned to the bottom (`margin-top:auto`), `min-width:0` on every grid/flex child, no text column narrower than 28ch.
- Services as numbered rows (01-05) linking to WhatsApp with a message for that job.

## 7. Type, motion and effects (premium but light)
- Display type: fluid `clamp()`, tight tracking, line-height about .9-.95. Section H2 bigger and tighter. Mono labels 11-12 px, wide tracking.
- Hero name: wrap each WORD in a `white-space:nowrap` span, letters inside it. Never split inside a word. "Muhammad" must fit its column at 360 px.
- Easing: enter cubic-bezier(0.16,1,0.3,1), exit cubic-bezier(0.7,0,0.84,0). Hover 100-150 ms, transitions 150-300 ms, nothing over about 700 ms. Stagger the first 6-8 items, 30-60 ms apart.
- Scroll reveal: not too early and not too late. Trigger when the element is about 12-15% inside the viewport (rootMargin), duration 600-700 ms, small rise (16-24 px), one time only. Test the feel on a laptop and a phone.
- Allowed effects: aurora from 2-3 CSS radial gradients (slow transform drift), tiny inline SVG grain, glass on the sticky bar and at most 3 more surfaces (`backdrop-filter` with an `@supports` solid fallback, never animate blur), one-pass sheen, scroll progress bar, counters for real numbers only, magnetic main button (desktop, max 8 px), slow tool marquee of real tech names (static on touch), custom cursor dot + ring.
- Custom cursor: only `(hover:hover) and (pointer:fine)`; the native cursor stays visible; ring grows with `scale()`, not width/height.
- Lite mode switch: reduced-motion, coarse pointer or no hover, Save-Data, deviceMemory <= 2, or 2g. Lite mode turns off cursor, spotlight, marquee motion, counters, sheen. Do not use hardwareConcurrency (cheap phones report wrong values).
- Not allowed: three.js, WebGL, particles, video backgrounds, Lottie, heavy parallax, big GIFs, big libraries, JS tilt.

## 8. Logo mark ("MI")
One clean monogram tile: rounded square, crisp letters, subtle depth (soft gradient, one inner highlight, soft shadow), CSS/SVG only. No mirrored reflection, no heavy effects. Same design in favicon, top bar, hero card and footer. Render at 24, 48 and 120 px and LOOK at it. (Lesson: the first coded-3D mark with a floor reflection looked odd on the page.)

## 9. Icons and buttons
- Official brand icon shapes as inline SVG (Simple Icons, CC0): WhatsApp, GitHub, Fiverr; clean line icon for email. Colour them from the palette, never brand green.
- Icon-only buttons need `aria-label`, `title`, a 48 px+ tap target and a visible focus ring. The cursor label may show the name.
- Header, hero, contact and footer use icons, not long text. Do not add a link that does not exist yet (no Upwork or LinkedIn icon until the owner sends the link).
- Burger icon on phones. "Back to top": label + up-arrow icon that gently bobs (transform only, stopped under reduced-motion/lite), `preventDefault` + `window.scrollTo`, no `#top` in the URL, no scroll on load or refresh, do not touch `history.scrollRestoration`.
- Every WhatsApp link opens `wa.me/<number>?text=<English message>`; services use a message for that job.

## 10. Screenshots and device frames
- Real screenshots only. Never edit, fake or recolour them. Check each for prices, private data, phone status bars, notifications. Crop the status bar and browser bar. WebP under 100 KB, real width/height attributes, lazy-loaded, alt text, caption "Real screenshots, taken by me."
- Show previews as device mockups, not raw screenshots. Match the frame to the project type:
  - Mobile apps and games: phone frame (rounded corners, 8-10 px bezel, camera pill, side buttons, soft shadow), screenshot `object-fit:cover; object-position:top`.
  - Websites: browser window (title bar with 3 NEUTRAL dots, never red/yellow/green; rounded URL pill with the real domain). Portrait phone captures show as a narrow "responsive view" window.
  - Browser extension: toolbar strip with the extension icon and the popup under it.
  - Local desktop apps: app-window frame.
- Trio layout: the FIRST screenshot goes in the middle (front, about 8% larger), the 2nd and 3rd left and right, same size as each other. Same stage size and ratio for every project so rows line up. Use a 3-column grid, not negative-margin overlap (it clipped and fought the layout). No JS tilt.
- If a project has no usable screenshot: a coded illustration or concept art is allowed, captioned honestly ("Illustration, not a screenshot." / "Concept artwork, not the real app."). Never present it as a screenshot.
- Tap/click opens a vanilla lightbox (Esc closes, focus trap, focus returns to the trigger).
- Never use a container-query size that can crush phones to a few px.

## 11. Performance and accessibility limits
- First visit transfer under 250 KB. Whole page under 750 KB with all images. CSS under 60 KB, JS under 25 KB, vanilla JS, deferred. Images WebP. Fonts self-hosted WOFF2 (about 65 KB).
- Mobile first: perfect at 360, 768 and 1280 px. No horizontal scroll, no overlapping text, tap targets 48 px+, body text 16 px+.
- Semantic HTML, one H1, heading order, alt text, visible focus, keyboard-friendly menu, unique title, meta description, Open Graph tags.
- `img,svg{max-width:100%;height:auto}` is mandatory (without `height:auto` older Android engines stretch images vertically).

## 12. Real-browser QA (mandatory)
- Lesson: in rounds 1-3 the agent had no browser, so stretched images, a broken hero name, tiny previews and squeezed text went unseen. Now: try `npm i puppeteer-core @sparticuz/chromium` in a scratch folder, serve the site locally, take real screenshots at 1280x720, 768 and 360, and LOOK at them. If no browser is possible, say so and verify with measured computed sizes.
- Check: hero name at 3 widths; every device stage at 1280 and 360; equal card heights (measure them); each image within 0.5% of its true ratio; no horizontal scroll; the burger menu open/closed; lightbox open/close with keyboard; icon buttons labelled; reduced-motion, lite and full modes; no unwanted scroll on refresh.
- Automated checks to keep: static checker (tag balance for div/section/ul/li/a/figure, no prices, no emoji, no green, palette-only hex, tap targets, animation durations), DOM test (menu, Esc, focus trap, reveal fallback), premium-effects test (stubbed desktop mouse, then hover:none and reduced-motion), contrast script that samples the REAL painted pixel including translucent layers and hover states.
- Bugs this found: gold WhatsApp pill inherited light-glass text (3.93:1), faded `opacity` text failing contrast, hover number gold on ivory (2.4:1), an edit that swallowed a closing `</div>`.

## 13. Git and Vercel
- Make a NEW repo and a NEW Vercel project when asked; do not touch old repos or projects.
- Work on a branch and open a PR. Vercel builds a preview. Do not merge until the owner says "merge".
- Preview/deployment URLs ask for a Vercel login (Deployment Protection). The production alias is public. Tell the owner. To make previews public: Dashboard, project, Settings, Deployment Protection, Vercel Authentication, Disabled (the agent usually cannot do this).
- Static site settings: Framework Other, Root Directory blank, Build and Install commands empty, Output Directory ".". Files at the repo root.
- After deploy open the public URL WITHOUT login, with a cache-buster (`/?v=N`), and confirm HTTP 200 for page, CSS, JS and images.
- Vercel Hobby is non-commercial. Fine for a portfolio demo; warn the owner before he sells through it.
- If a host fails, try GitHub Pages, Netlify or Cloudflare Pages. Give the exact error and the one manual step.

## 14. Content honesty
- Check every tech tag against the real repo (lesson: Blue Peak Store was wrongly tagged Next.js; it is plain HTML/CSS/JS + Supabase).
- Soften unprovable claims: no "tested line by line", "checked frame by frame", "tested on real phones", "same-day reply". Say "built with AI tools, then reviewed and finished by me" if true.
- No date-based proof ("5 links I checked today"). Use facts that never expire (6 featured projects, countries served).
- Hide empty, duplicate, broken or unsafe repos. Mark unfinished work honestly (status line, concept art label).
- Public contact links must work for a visitor. A private Fiverr "edit" page is not a public profile: ask for the public link.
- Do not show family, school marks, money details, hardware, hobbies or private plans.

## 15. Report format (short, simple English)
1. What was created or changed. 2. The idea taken from each source. 3. Measured sizes (HTML, CSS, JS, images, first visit KB) and real displayed sizes of previews. 4. Tested vs NOT tested. 5. Items the owner must confirm. 6. Links (preview, production) and what is merged or not.

## 16. Reviewer notes (for the AI that checks the agent's work)
- The preview needs a Vercel login, so review the CODE: `git clone` the public repo, fetch PR refs (`+refs/pull/*/head:refs/remotes/origin/pr/*`), diff the commits and read index.html / style.css.
- Verify: section classes, removed text really gone, tag balance, no Hindi/Urdu characters, no green hex, main untouched.
- Do not trust "done" without evidence. Ask the owner to look at the preview on PC and phone and send photos or a screen recording.

## 17. Owner's portfolio specifics (project appendix)
- Positioning: "Software Engineering student and AI-assisted builder and designer". Location: Abbottabad, Pakistan. Clients in Pakistan, UK, USA.
- Public contacts: WhatsApp 03485581969 (wa.me/923485581969), email min955379@gmail.com, GitHub github.com/min955379-glitch, Fiverr (ask for the public profile link).
- Repo and project: muhammad-ibrahim-portfolio-live (GitHub and Vercel, account min955379-6910).
- Selected work, in order: ReviewNudge (website), Mental Maths Practice (mobile app, phone frame), My English Practice (website), BluePeak Terminal (website, sign-in required), Street Food Empire (Android game, phone frame), Blue Peak Store (website, bag screen shown without prices).
- More work: DaemonCut (local app, concept artwork label), Fitness Pro (website), Chat Bridge (Chrome extension), DailyMB (Android app).
- Never show: Bazaar (storefront down), genvexa, appp, New-web, Muhmmad-Ibrahim-new-ga-e, the three Urban Cafe repos, Skin Solutions, BluePeak Fitness, AuraCut, Master-Clipping-Tool, Write-naturally, any ISSB/Navy content.
- Owner decisions so far: "Honest note" block removed; service "AI-assisted building" removed (5 services remain); icons instead of long button text; no reviews; no prices.
- Business context: websites for small local businesses from Rs 3,500, Rs 500 demo, delivery 3-5 days (never on the portfolio itself). Demo footer credit for client demos: "Demo design by Muhammad Ibrahim, Website Developer aur Designer".

## 18. Version history: what we missed in round 1 and fixed later
| Round | Missed | Fix now a rule |
|---|---|---|
| 1 | Generic look, heavy old three.js portfolio, no plan stage | Research 10+ portfolios, two-stage workflow, light static build |
| 1-2 | Stretched previews, hero name split "Muha/mmad", palette talk on page, tiny previews, squeezed "more work" text | Sections 7, 8, 10, 12 |
| 2 | Unprovable claims, wrong tech tags, dated proof strip | Section 14 |
| 3 | Raw screenshots instead of device frames, uneven sizes, no clear sections, full-dark colour experiment | Sections 3, 6, 10 |
| 4 | Odd MI mark, text buttons instead of icons, no burger icon, unequal cards, useless DailyMB shots, extra service | Sections 6, 8, 9, 10 |
