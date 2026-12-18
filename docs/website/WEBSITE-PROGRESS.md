# BhaktiNagari Website — Progress Log

Branch: `feature/bhaktinagari-website-completion` · Never merge to `main` or promote to Production without the owner's approval.

## Completed
- [x] Phase 1 — Repository and live-site audit → `INITIAL-WEBSITE-AUDIT.md` (18 Dec 2026)
- [x] Live-site screenshots (desktop 1440, mobile 500) → `screenshots/`

## In progress
- [ ] Phase 2 — Brand & design system (waiting on blockers B1, B2)

## Blockers (see audit §10)
- B1: production source code is not in GitHub. Need it pushed, or approval to rebuild live-only pages from `main`.
- B2: owner's go-ahead to install the npm packages listed in `package.json` on the build machine.
- B3: Vercel `NEXT_PUBLIC_SITE_URL` produces `localhost:3000` canonicals on live.
- B4: no confirmed Play Store link. B5: no confirmed social accounts / contact details.

## Exact next step
1. If B1 resolved: rebase this branch onto the pushed live code, re-run the audit diff, then start Phase 2.
2. Else: `pnpm install`, `pnpm build` on `main`, then Phase 2 (BhaktiNagari tokens from `Bhavlaya-android-app/docs/brand/`, logo SVGs from `assets/brand/bhaktinagari/svg/`).

## Phase plan
1. Audit ✅ · 2. Brand & design system · 3. Homepage · 4. Bhajan/Mantra/Aarti/Chalisa · 5. Temples · 6. Panchang & festivals · 7. Knowledge, scriptures, stories · 8. Tools · 9. Rashifal (own engine) · 10. Search · 11. SEO/AEO/GEO & content management · 12. QA · 13. Vercel Preview
