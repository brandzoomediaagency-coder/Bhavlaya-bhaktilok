# BhaktiNagari Website — Progress Log

Branch: `feature/bhaktinagari-website-completion` · Never merge to `main` or promote to Production without the owner's approval.

## Completed
- [x] Phase 1 — Repository and live-site audit → `INITIAL-WEBSITE-AUDIT.md` (18 Dec 2026)
- [x] Live-site screenshots (desktop 1440, mobile 500) → `screenshots/`

- [x] Phase 2 — Brand & design system: palette, Mukta + Tiro Devanagari fonts, logos and icons from the Android app, honest contact/author/footer (commit 72c8b25) → `DESIGN-SYSTEM.md`
- [x] Panchang engine on the Android app's method, validated against published Panchangs → `PANCHANG-AND-RASHIFAL-INTEGRATION.md`

## In progress
- [ ] Phase 6 — wire the new engine into Panchang pages (waits on B1 so the live Panchang page is extended, not replaced)
- [ ] Phase 3 — homepage rebuild (waits on B1)

## Blockers (see audit §10)
- B1: production source code is not in GitHub. Need it pushed, or approval to rebuild live-only pages from `main`.
- ~~B2~~: install approved by owner on 18 Dec 2026 (project packages + astronomy-engine).
- B3: Vercel `NEXT_PUBLIC_SITE_URL` produces `localhost:3000` canonicals on live.
- B4: no confirmed Play Store link. B5: no confirmed social accounts / contact details.

## Exact next step
1. Check `git ls-remote --heads origin` for the owner's push of the live code (B1).
2. When it arrives: merge it into this branch, re-run the audit diff, then wire the engine into the live Panchang page and rebuild the homepage.
3. Until then: work that doesn't touch live-only pages (content model, temple data structure, docs).

## Phase plan
1. Audit ✅ · 2. Brand & design system · 3. Homepage · 4. Bhajan/Mantra/Aarti/Chalisa · 5. Temples · 6. Panchang & festivals · 7. Knowledge, scriptures, stories · 8. Tools · 9. Rashifal (own engine) · 10. Search · 11. SEO/AEO/GEO & content management · 12. QA · 13. Vercel Preview
