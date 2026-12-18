# BhaktiNagari — Initial Website Audit

**Audit date:** 18 December 2026
**Branch:** `feature/bhaktinagari-website-completion` (created from `main` @ `8a683c8`)
**Scope:** GitHub repository, the live Vercel deployment, and the bhaktilok.in reference (information architecture only).

This audit was written from direct inspection. Earlier reports in `docs/` were not taken as accurate; where they disagree with the code, the code wins.

---

## 1. Repository identity check

```text
pwd                      /home/claude/bhavlaya-bhaktilok
git remote -v            origin https://github.com/brandzoomediaagency-coder/bhavlaya-bhaktilok
git branch --show-current main  (before branching)
git status --short       clean
git log -5 --oneline     8a683c8 feat(billing): update Bhavlaya subscription to ₹1 for 3 days followed by ₹499/mo …
```

* This **is** the website repository (Next.js app, no Android code). The Android app lives in `brandzoomediaagency-coder/Bhavlaya-android-app` and was only read, never changed.
* Vercel is linked to this repository: the `main` commit carries a successful `Vercel` commit status pointing to the `amit-rai/bhavlaya-bhaktilok` project. Pushing a branch therefore produces a Preview deployment.
* Last push to `main`: **18 Nov 2026**.

## 2. Stack

| Item | Found |
|---|---|
| Next.js | 16.4.6 (App Router, `cacheComponents: true`, Turbopack) |
| React | 19.3.0 |
| TypeScript | 5, strict |
| Styling | Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`), tokens in `src/app/globals.css` |
| Fonts | `next/font/google`: Noto Sans Devanagari, Noto Serif Devanagari, Inter |
| Icons | lucide-react |
| State | zustand |
| Package manager | pnpm 10.28.1 |
| Database | `@supabase/*` listed in `package.json` but **not imported anywhere** in `src/` |
| Auth | none in this repo |
| Content store | one TypeScript file, `src/data/devotionalData.ts` (1,259 lines) |
| CMS | none (`/admin` is a client-side mock-up, see §5) |
| Tests | 3 `tsx` scripts: Panchang sanity, search, subscription |
| Size | ~16,300 lines of TS/TSX, 70 route files |

## 3. Critical finding — the live site is not built from this repository

The page served at `https://bhavlaya-bhaktilok.vercel.app/` today is **substantially newer and better** than `main`:

| Live site has | In GitHub `main`? | In the Android repo's `Bhavlaya-bhaktilok-main/` copy? |
|---|---|---|
| `/app` Android app page (says app is "coming soon", no Play link) | No | No |
| `/deity/*` hub pages (Ganesh, Shiv, Vishnu, Krishna, Ram, Hanuman, Durga, Lakshmi, Saraswati, Surya) | No | No |
| `/audio-credits`, real bell & conch recordings | No (main synthesises sound) | No |
| 27 mantras with verse-level source citations | No (main has 5) | No |
| Saint-poet bhajans (Meerabai, Surdas, Tulsidas) | No (main has 4 different bhajans) | No |
| Panchang with tithi/nakshatra/yoga/karana **end times**, 30 cities, date picker | No | No |
| Festival calendar computed forward from today (Gita Jayanti 20 Dec 2026, Makar Sankranti 15 Jan 2027 …) | No (hardcoded `date2026`) | No |
| Moon-transit Rashifal with honest disclaimer | No (generic text) | Partly (API route) |

**Conclusion:** production was deployed from code that is not in any repository this session can see (most likely a local `vercel` deploy around 20 Nov 2026). The Android docs reference a local folder on a Mac (`/Users/sumit/Desktop/BhaktiLok Project`), which may hold it.

**Risk:** if this branch is built on `main` and later promoted, the live pages above would disappear. This is the main blocker only the owner can clear (see §10).

## 4. Current live site (browser inspection, 18 Dec 2026)

Screenshots: `docs/website/screenshots/live-2026-12-18-desktop-1440.jpg`, `live-2026-12-18-mobile-500.jpg`.

Working well:
* Header with 9 mega-menus, top date bar, search, mobile bottom navigation.
* Homepage sections: hero + search, today's devotion, deity hubs, Panchang widget, collections, bhajans, mantras, aarti/chalisa, upcoming vrat & festivals, sacred sounds, sadhana tools, temples, Rashifal, articles, app promotion, footer.
* Panchang in the browser shows today's values for New Delhi (sunrise 7:08 AM, sunset 5:27 PM, Shukla Navami till 11:15 PM), which are plausible.

Problems found:
* **Server HTML is stale.** The HTML served before JavaScript runs (what search engines and link previews read) still says *Friday, 20 November 2026*. Panchang/Rashifal are fixed at build time and only correct themselves in the browser.
* **Canonical, Open Graph and Twitter URLs point to `localhost:3000`** — every page tells Google its real address is localhost. Cause: `NEXT_PUBLIC_SITE_URL` is set wrongly in Vercel or at build.
* Brand is still **Bhavlaya / भावलय**, not BhaktiNagari.
* Duplicated search label text ("भावलय में खोजें खोजें"); "7 भजन" count with 5 shown; stray "त्वरित साधन" label; "Mobile Sanctuary" English fragment.
* Email subscription box shown though the service is not live.
* Content is thin for a "complete destination": 7 bhajans, 27 mantras, 5 aartis, 2 chalisas, 3 stotras, 6 temples, 2 granth, 5 encyclopedia entries.

## 5. GitHub `main` — feature status (works / UI-only / wrong)

| Area | Status | Notes |
|---|---|---|
| Routing | Works | 70 route files; legacy redirects in `middleware.ts` and `next.config.ts` |
| Bhajan / Mantra / Aarti / Chalisa / Stotra detail pages | Works, thin | 4 / 5 / 5 / 2 / 3 items |
| Category filters `/bhajan?deity=durga` etc. | Mostly empty | Mega-menu links to ~30 filters with no matching content; query-string pages aren't distinct indexable pages |
| Temples | Works, **unverified data** | 6 temples; darshan/aarti timings have no source; image paths `/images/temples/*.jpg` **do not exist** (broken images) |
| Jyotirlinga / Shaktipeeth pages | Thin | Static lists |
| Festivals | **Wrong for future years** | `date2026` strings hardcoded; nothing for 2027 |
| Panchang engine | **Low accuracy** | See §6 |
| Rashifal | **Fabricated** | Same generic "prediction" text for all 12 signs, presented as today's Rashifal |
| Authors | **Fabricated** | Two invented scholars with invented credentials ("gold medal", PhD). Must be removed |
| Articles | Thin | ~6 articles attributed to the invented authors |
| Search | Works | Client-side engine with Hindi/Hinglish synonyms (`src/lib/searchEngine.ts`) — reusable |
| Tools | Mostly work | Jap mala, bell, puja checklist, sankalp, punya ledger, baby names, Rahukaal/Choghadiya (via Panchang widget) |
| `/admin` | UI-only, **public** | Client page with fake CRUD; no auth; should not be publicly reachable or indexed |
| `/premium`, `/account/plan`, `/api/subscription/*` | Web subscription flow | In-memory "verification" with a `TEST_SIMULATION` mode on a public endpoint. Brief says: no new web subscription flow, no PayU on the frontend |
| Social links / support email | **Invented** | `@BhavlayaOfficial`, `support@bhavlaya.com` etc. with no evidence they exist |
| Default domain | Unowned | `bhavlaya.com` hard-wired as fallback canonical |
| Sitemap / robots | Present | Sitemap lists `/admin`-adjacent routes and uses `new Date()` for every `lastModified` |
| PWA | Present | `sw.js`, manifest, offline page |
| Supabase | Unused | Dependency only |

## 6. Panchang engine (`src/lib/panchangEngine.ts` in `main`)

* Sun: low-precision formula (~0.01°), acceptable.
* **Moon: wrong second term** — uses `sin(2F − M)` where the evection/variation term needs the elongation `D`. Errors reach ~1–2°, which moves tithi/nakshatra boundaries by **hours**.
* Moonrise/moonset are a rough linear guess from elongation, not a calculation.
* Hindu month derived from the solar sign (not the amanta/purnimanta lunar month).
* Vikram Samvat rule is naive; samvatsara name "(कालयुक्त)" is hardcoded.
* No end times, only 12 cities, no explicit time zone handling (relies on the runner's clock).
* Tests only check that sunrise is AM and sunset is PM — they do not test accuracy.

**Better source inside the owner's own projects:** the Android app's offline engine (`astrology/` in `Bhavlaya-android-app`) is built on the MIT-licensed **Astronomy Engine** (sub-arcminute vs JPL DE440), with Lahiri ayanamsa, Vimshottari dasha, Gochar, Ashtakoota and numerology. Astronomy Engine has an official JavaScript/TypeScript edition (`astronomy-engine` on npm, same author, same algorithms). Porting the website's Panchang/Rashifal onto it keeps web and app on one methodology without a third-party API. (The live site's Panchang appears to already use a better engine, but its source isn't available — see §3.)

## 7. Brand assets already available

The Android repository already contains a finished BhaktiNagari identity owned by Code Crew Labs:
* `assets/brand/bhaktinagari/svg/` — symbol, horizontal, stacked, light/dark, monochrome logos and English/Hindi wordmarks, maskable app icon.
* `docs/brand/BHAKTINAGARI-COLOUR-TYPOGRAPHY.md` — the exact palette in the brief (Temple Brown `#39251F`, Warm Ivory `#FFF8ED`, Soft Cream `#F5EBDD`, Antique Gold `#B58B55`, Muted Saffron `#C7804B`, Deep Sage `#435B50`, text `#292722` / `#777269`, divider `#EAE5DC`) and type system (Mukta for UI/body, Tiro Devanagari Hindi/Sanskrit for display and verses, Yatra One for sparing festive accents).

The website will reuse these files so web and app match.

## 8. SEO issues

1. Canonical/OG pointing at localhost (live) or an unowned domain (main).
2. Today-dependent pages (Panchang, Rashifal, festivals) rendered at build time.
3. Filter pages as query strings, so deity collections are not separately indexable.
4. Every sitemap entry uses build time as `lastModified`.
5. Thin pages (detail pages with a few lines) and fabricated authorship weaken E-E-A-T.
6. No structured data audit has been done; existing JSON-LD will be reviewed in Phase 11.

## 9. Performance & accessibility (static review)

* Three Google font families loaded globally; Devanagari fonts are large. Plan: Mukta + one Tiro face, `display: swap`, subset by script.
* Decorative animated hero; has a "pause motion" button on live (good). Need `prefers-reduced-motion` everywhere.
* Skip link present on live. Contrast of saffron-on-ivory text needs checking against the new palette (Muted Saffron `#C7804B` on ivory is below 4.5:1 for small text; use the darker `#9B5624` for text).
* Lighthouse/Core Web Vitals not measured yet (needs a running build).

## 10. Blockers and what is needed

| # | Blocker | Who can clear it |
|---|---|---|
| B1 | Source code of the current production deployment is not in GitHub | Owner: push it (e.g. to a branch `live-snapshot`) from the computer it was deployed from |
| B2 | Installing the project's npm packages to build and test needs the owner's go-ahead | Owner |
| B3 | Canonical URL env var on Vercel shows `localhost:3000` | Owner, in Vercel project settings (Production `NEXT_PUBLIC_SITE_URL` = `https://bhavlaya-bhaktilok.vercel.app` until the domain is bought) |
| B4 | Play Store listing not live | Owner — app CTA will say "coming soon" until a real link is confirmed |
| B5 | No verified social accounts or business contact | Owner — site will show none until real ones are given |

## 11. Bhaktilok reference — information architecture notes (no content copied)

* Nine top-level sections, each a grouped mega-menu (Bhajan, Mantra, Aarti, Temple, Vrat & Festivals, Dharma directory, Katha, Religious collection, Sadhana tools).
* Strong **cross-linking by deity**: a Hanuman bhajan links to Hanuman mantra, aarti, chalisa and temples. Festivals link to their vrat katha and temples.
* Homepage: daily Panchang card → visual tiles → latest articles → rashi selector → bhajans → mantra → aarti → chalisa → upcoming festivals → daily sadhana → quick links.
* Tools are grouped as counters/trackers, calculators/planners, finders, audio, generators, quizzes.
* Footer: brand blurb, grouped quick links, policies, copyright.

BhaktiNagari takes the *breadth and deity-centred linking* idea only. Layout, visuals, copy and code are original.

## 12. Proposed architecture

1. **Content layer:** typed content modules per type (`src/content/{bhajan,mantra,aarti,chalisa,stotra,temple,festival,katha,scripture,article}.ts`) with a shared schema (`id`, `slug`, `title`/`titleEn`, `deityIds[]`, `status: draft|review|published|archived`, `source`, `licence`, `reviewedAt`, SEO fields). A validation script fails the build on duplicate slugs, missing sources, or published items without required fields. This keeps the site static and fast now and maps 1:1 onto Supabase tables later (schema doc in `CONTENT-ARCHITECTURE.md`).
2. **Deity graph:** `/deity/[slug]` hubs aggregate everything linked to a deity; detail pages show related items from the graph.
3. **Calculation layer:** one `src/lib/astro/` module on `astronomy-engine` for Panchang, festivals (computed per year from tithi rules), Moon-transit Rashifal; rendered per request (or revalidated daily) in IST with explicit city.
4. **Routes:** keep every existing public URL; add path-based collection pages (`/bhajan/deity/hanuman`) alongside the query filters.
5. **Brand:** BhaktiNagari tokens and logo from the shared Android assets.
6. **Remove or gate:** fabricated authors, generic Rashifal, invented social links/email, `/admin` (noindex + not linked), web subscription UI (kept out of navigation; no new flow).

## 13. Next step

Phase 2 (brand & design system) starts once B1/B2 are answered. If B1 can't be resolved, the plan is to build on `main` and rebuild the live-only pages (app page, deity hubs, audio credits, computed festivals) from scratch so nothing the public can see today is lost.
