# Panchang and Rashifal — Calculation and Integration

Status: Panchang engine built and tested (18 Dec 2026). Not yet wired into pages. Rashifal not started.

## Rules this follows
- No third-party Panchang or astrology API, at build time or at runtime.
- No hardcoded "today" values. Every value is computed from date + location.
- The location and the calculation method are shown with every result.
- Astrology is presented as tradition and belief, not science (see `/editorial-policy`).

## Engine: `src/lib/astro/`
| File | Role |
|---|---|
| `zone.ts` | Time-zone maths with `Intl` only (no library): local midnight, offsets, formatting |
| `sidereal.ts` | Sun and Moon longitudes, true Lahiri ayanamsa |
| `names.ts` | Hindi and English names: tithi, nakshatra, yoga, karana, vara, month, rashi, ritu, choghadiya |
| `panchang.ts` | `computePanchang(date, location)` and `CALCULATION_METHOD` |
| `panchang.test.ts` | Regression and structural tests (`pnpm run test:astro`) |

Astronomy comes from **astronomy-engine 2.1.19 (MIT)**, the same library the BhaktiNagari Android app uses, so both give the same numbers.

### Method (same as the Android app)
- **Ayanamsa:** true Lahiri. Mean 23.245522556° at JD 2435553.5, Lieske precession (5029.0966T + 1.11113T² − 0.000006T³ arcsec), plus nutation in longitude. Same constants as `AyanamsaCalculator.kt`.
- **Sunrise/sunset:** upper limb at sea-level horizon with standard refraction.
- **Vedic day:** the tithi, nakshatra, yoga and karana running at local sunrise. Every span that falls between sunrise and next sunrise is listed with exact start and end (found by root search to 1 second).
- **Lunar month:** amanta, named from the Sun's sidereal sign at the previous new moon; adhika when the Sun stays in the same sign across two new moons. Purnimanta name also given.
- **Years:** Vikram Samvat and Shaka from the amanta month (new year at Chaitra Shukla Pratipada).
- **Muhurta:** Brahma (sunrise −96 to −48 min), Abhijit (midday ± day/30), Rahu Kaal, Yamaganda and Gulika (eighths of daylight by weekday), day and night Choghadiya.

### Validation
New Delhi, 18 Dec 2026, against two published Panchangs (grahaguru.in, shubhpanchang.com, read 18 Dec 2026) and the current live site:

| Item | Engine | Published |
|---|---|---|
| Sunrise / sunset | 07:07 / 17:27 | 07:08 / 17:27 |
| Tithi | Shukla Navami till 23:14 | Shukla Navami till 23:14 |
| Nakshatra | Uttara Bhadrapada till 16:10 | till 16:09–16:10 |
| Yoga | Vyatipata till 12:18 | till 12:17 |
| Karana | Balava till 11:27 | till 11:26 |
| Month | Margashirsha (amanta) | Margashirsha |
| VS / Shaka | 2083 / 1948 | 2083 / 1948 |
| Rahu Kaal | 11:00–12:17 | 11:00–12:18 |

All within one minute. The tests also check sunrise/sunset ordering and muhurta windows for 4 cities × 12 months. Runtime is about 30 ms per day.

Published Panchangs were used only to check results. Nothing from them is copied into the site.

## Still to do
1. Wire the engine into the Panchang widget, the Panchang page and `/api/v1/panchang` (replacing `src/lib/panchangEngine.ts`) once the live site's code is in GitHub, so the live Panchang page is extended, not replaced.
2. City picker with IANA time zones; browser location only after the user allows it.
3. Render today's values at request time (daily cache), not frozen at build time.
4. Festival dates computed per year from tithi rules instead of fixed dates.
5. Rashifal: own engine, consistent with the Android app's rules. No third-party API, no invented predictions.
