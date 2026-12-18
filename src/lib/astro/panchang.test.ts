// Regression tests for the BhaktiNagari Panchang engine (src/lib/astro).
// Reference values for New Delhi, 18 Dec 2026, were checked against two
// independently published Panchangs (grahaguru.in and shubhpanchang.com,
// read 18 Dec 2026). They are used here only as test expectations; the engine
// itself calls no outside service.

import { computePanchang, type PanchangLocation } from "./panchang";

const DELHI: PanchangLocation = {
  id: "new-delhi",
  name: { hi: "नई दिल्ली", en: "New Delhi" },
  latitude: 28.6139,
  longitude: 77.209,
  timeZone: "Asia/Kolkata",
};

let passed = 0;
let failed = 0;
function assert(ok: boolean, msg: string) {
  if (ok) {
    passed++;
    console.log(`  ✓ ${msg}`);
  } else {
    failed++;
    console.error(`  ✗ ${msg}`);
  }
}

/** Minutes since local midnight (IST) of an ISO instant, plus day offset. */
function istMinutes(iso: string | null, baseDay = 18): number {
  if (!iso) return NaN;
  const d = new Date(new Date(iso).getTime() + 330 * 60_000);
  return (d.getUTCDate() - baseDay) * 1440 + d.getUTCHours() * 60 + d.getUTCMinutes();
}
function near(iso: string | null, hh: number, mm: number, tol = 2, baseDay = 18) {
  return Math.abs(istMinutes(iso, baseDay) - (hh * 60 + mm)) <= tol;
}

console.log("Panchang engine: New Delhi, 18 Dec 2026");
const p = computePanchang({ year: 2026, month: 12, day: 18 }, DELHI);

assert(near(p.sunrise, 7, 8), `sunrise ≈ 07:08 (got ${istMinutes(p.sunrise)} min)`);
assert(near(p.sunset, 17, 27), `sunset ≈ 17:27`);
assert(p.tithi[0].name.en === "Navami" && p.tithi[0].pakshaKey === "shukla", "tithi at sunrise is Shukla Navami");
assert(near(p.tithi[0].end, 23, 14), "Navami ends ≈ 23:14");
assert(p.nakshatra[0].name.en === "Uttara Bhadrapada", "nakshatra is Uttara Bhadrapada");
assert(near(p.nakshatra[0].end, 16, 10), "Uttara Bhadrapada ends ≈ 16:10");
assert(p.yoga[0].name.en === "Vyatipata", "yoga is Vyatipata");
assert(near(p.yoga[0].end, 12, 17), "Vyatipata ends ≈ 12:17");
assert(p.karana[0].name.en === "Balava", "first karana is Balava");
assert(near(p.karana[0].end, 11, 26), "Balava ends ≈ 11:26");
assert(p.month.amanta.en === "Margashirsha", "amanta month is Margashirsha");
assert(p.vikramSamvat === 2083 && p.shakaSamvat === 1948, "VS 2083, Shaka 1948");
assert(near(p.muhurta.rahuKaal?.start ?? null, 11, 0) && near(p.muhurta.rahuKaal?.end ?? null, 12, 18), "Rahu Kaal ≈ 11:00–12:18");

console.log("\nStructural checks across cities and a full year");
const CITIES: PanchangLocation[] = [
  DELHI,
  { id: "mumbai", name: { hi: "मुंबई", en: "Mumbai" }, latitude: 19.076, longitude: 72.8777, timeZone: "Asia/Kolkata" },
  { id: "varanasi", name: { hi: "वाराणसी", en: "Varanasi" }, latitude: 25.3176, longitude: 82.9739, timeZone: "Asia/Kolkata" },
  { id: "kathmandu", name: { hi: "काठमांडू", en: "Kathmandu" }, latitude: 27.7172, longitude: 85.324, timeZone: "Asia/Kathmandu" },
];
let structuralFailures = 0;
for (const city of CITIES) {
  for (let m = 1; m <= 12; m++) {
    const q = computePanchang({ year: 2026, month: m, day: 15 }, city);
    const rise = new Date(q.sunrise ?? NaN).getTime();
    const set = new Date(q.sunset ?? NaN).getTime();
    const next = new Date(q.nextSunrise ?? NaN).getTime();
    const ok =
      rise < set &&
      set < next &&
      q.tithi.length >= 1 &&
      q.nakshatra.length >= 1 &&
      new Date(q.muhurta.brahma?.end ?? NaN).getTime() <= rise &&
      q.choghadiya.day.length === 8 &&
      q.choghadiya.night.length === 8;
    if (!ok) {
      structuralFailures++;
      console.error(`  ✗ ${city.name.en} 2026-${m}-15 failed structural checks`);
    }
  }
}
assert(structuralFailures === 0, `${CITIES.length * 12} city-days pass ordering and muhurta checks`);

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
