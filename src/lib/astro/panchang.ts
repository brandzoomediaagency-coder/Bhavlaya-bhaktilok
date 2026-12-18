/**
 * BhaktiNagari daily Panchang (Drik-ganita), computed on our own server with no third-party
 * Panchang API. Method matches the Android app's PanchangEngine.kt; see
 * docs/website/PANCHANG-AND-RASHIFAL-INTEGRATION.md for details and validation results.
 */
import { Body, Observer, Search, SearchMoonPhase, SearchRiseSet, MakeTime, type AstroTime } from "astronomy-engine";
import { moonTropical, norm360, siderealSunMoon, sunTropical, lahiriAyanamsa } from "./sidereal";
import {
  AMAVASYA, CHOGHADIYA, LUNAR_MONTHS, NAKSHATRAS, PAKSHA, PURNIMA, RASHIS, RITUS, TITHI_IN_PAKSHA, VARAS, YOGAS,
  karanaName, type Name,
} from "./names";
import { addDays, isoDate, weekdayOf, zonedTimeToUtc, type LocalDate } from "./zone";

export interface PanchangLocation {
  id: string;
  name: Name;
  state?: string;
  latitude: number;
  longitude: number;
  timeZone: string;
}

export const CALCULATION_METHOD = {
  engine: "Astronomy Engine 2.1.19 (MIT) — apparent geocentric positions",
  ayanamsa: "Lahiri (Chitrapaksha), true",
  sunrise: "Upper limb of the Sun at the sea-level horizon, with standard atmospheric refraction",
  dayStart: "Vedic day: tithi, nakshatra, yoga and karana are those running at local sunrise (udaya)",
  month: "Amanta lunar month (new moon to new moon); Purnimanta name also given",
  version: "bn-panchang-1.0 (18 Dec 2026)",
} as const;

const NAK_SPAN = 360 / 27;
const DAY_MS = 86400000;

type Quantity = (t: AstroTime) => number;

const elongation: Quantity = (t) => norm360(moonTropical(t) - sunTropical(t));
const moonSidereal: Quantity = (t) => siderealSunMoon(t).moon;
const yogaSum: Quantity = (t) => {
  const s = siderealSunMoon(t);
  return norm360(s.sun + s.moon);
};

function wrap180(deg: number): number {
  const x = norm360(deg);
  return x > 180 ? x - 360 : x;
}

/** First time after `from` when the steadily increasing angle `q` reaches `boundaryDeg`. */
function crossing(q: Quantity, boundaryDeg: number, from: AstroTime, limitDays = 1.6): AstroTime | null {
  return Search((t) => wrap180(q(t) - boundaryDeg), from, from.AddDays(limitDays), { dt_tolerance_seconds: 1 });
}

export interface Span {
  index: number; // 0-based index within its cycle
  name: Name;
  start: string | null; // ISO instant; null when it began before the search window
  end: string | null; // ISO instant; null when it runs past the search window
}

export interface TithiSpan extends Span {
  number: number; // 1–30
  paksha: Name;
  pakshaKey: "shukla" | "krishna";
}

function tithiInfo(index0: number): Omit<TithiSpan, "start" | "end"> {
  const number = index0 + 1;
  const shukla = number <= 15;
  const inPaksha = shukla ? number : number - 15;
  const name = number === 15 ? PURNIMA : number === 30 ? AMAVASYA : TITHI_IN_PAKSHA[inPaksha - 1];
  return {
    index: index0,
    number,
    name,
    paksha: shukla ? PAKSHA.shukla : PAKSHA.krishna,
    pakshaKey: shukla ? "shukla" : "krishna",
  };
}

/** Every span of a cyclic quantity between two instants, with exact start and end times. */
function spansBetween(
  q: Quantity,
  span: number,
  count: number,
  from: AstroTime,
  to: AstroTime,
): Array<{ index: number; start: AstroTime | null; end: AstroTime | null }> {
  const out: Array<{ index: number; start: AstroTime | null; end: AstroTime | null }> = [];
  let index = Math.floor(q(from) / span) % count;
  let start: AstroTime | null = null;
  let cursor = from;
  for (let guard = 0; guard < 8; guard++) {
    const boundary = ((index + 1) % count) * span;
    const end = crossing(q, boundary, cursor);
    out.push({ index, start, end });
    if (!end || end.ut >= to.ut) break;
    start = end;
    cursor = end.AddDays(1 / 86400);
    index = (index + 1) % count;
  }
  return out;
}

const iso = (t: AstroTime | null) => (t ? t.date.toISOString() : null);

export interface Window {
  key: string;
  name: Name;
  start: string;
  end: string;
  quality: "good" | "neutral" | "bad";
}

// Eighth of the day (1-based) ruled by Rahu, Yamaganda and Gulika, Sunday first.
const RAHU_SEGMENT = [8, 2, 7, 5, 6, 4, 3];
const YAMAGANDA_SEGMENT = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SEGMENT = [7, 6, 5, 4, 3, 2, 1];

// Choghadiya order and the first period of each day/night, Sunday first.
const CHOG_DAY_ORDER = ["udveg", "chal", "labh", "amrit", "kaal", "shubh", "rog"];
const CHOG_DAY_START = ["udveg", "amrit", "rog", "labh", "shubh", "chal", "kaal"];
const CHOG_NIGHT_ORDER = ["shubh", "amrit", "chal", "rog", "kaal", "labh", "udveg"];
const CHOG_NIGHT_START = ["shubh", "chal", "kaal", "udveg", "amrit", "rog", "labh"];

function choghadiya(start: Date, end: Date, order: string[], first: string): Window[] {
  const part = (end.getTime() - start.getTime()) / 8;
  const offset = order.indexOf(first);
  return Array.from({ length: 8 }, (_, i) => {
    const key = order[(offset + i) % 7];
    const c = CHOGHADIYA[key];
    return {
      key,
      name: { hi: c.hi, en: c.en },
      quality: c.quality,
      start: new Date(start.getTime() + part * i).toISOString(),
      end: new Date(start.getTime() + part * (i + 1)).toISOString(),
    };
  });
}

function segment(sunrise: Date, sunset: Date, eighth: number) {
  const part = (sunset.getTime() - sunrise.getTime()) / 8;
  return {
    start: new Date(sunrise.getTime() + part * (eighth - 1)).toISOString(),
    end: new Date(sunrise.getTime() + part * eighth).toISOString(),
  };
}

export interface LunarMonthInfo {
  amanta: Name;
  amantaIndex: number; // 0 = Chaitra
  purnimanta: Name;
  purnimantaIndex: number;
  isAdhika: boolean;
}

function lunarMonthAt(t: AstroTime, pakshaKey: "shukla" | "krishna"): LunarMonthInfo {
  const prevNew = SearchMoonPhase(0, t, -32);
  const nextNew = SearchMoonPhase(0, t, 32);
  if (!prevNew || !nextNew) throw new Error("New moon search failed");
  const r1 = Math.floor(siderealSunMoon(prevNew).sun / 30);
  const r2 = Math.floor(siderealSunMoon(nextNew).sun / 30);
  const amantaIndex = (r1 + 1) % 12;
  const purnimantaIndex = pakshaKey === "krishna" ? (amantaIndex + 1) % 12 : amantaIndex;
  return {
    amanta: LUNAR_MONTHS[amantaIndex],
    amantaIndex,
    purnimanta: LUNAR_MONTHS[purnimantaIndex],
    purnimantaIndex,
    isAdhika: r1 === r2,
  };
}

export interface DailyPanchang {
  date: string; // YYYY-MM-DD local
  location: PanchangLocation;
  method: typeof CALCULATION_METHOD;
  generatedAt: string;
  vara: Name;
  weekday: number;
  sunrise: string | null;
  sunset: string | null;
  nextSunrise: string | null;
  moonrise: string | null;
  moonset: string | null;
  tithi: TithiSpan[]; // first entry is the udaya tithi
  nakshatra: Span[];
  yoga: Span[];
  karana: Span[];
  month: LunarMonthInfo;
  ritu: Name;
  sunRashi: Name;
  moonRashi: Name;
  vikramSamvat: number;
  shakaSamvat: number;
  ayanamsaDeg: number;
  muhurta: {
    brahma: Window | null;
    abhijit: Window | null;
    rahuKaal: Window | null;
    yamaganda: Window | null;
    gulika: Window | null;
  };
  choghadiya: { day: Window[]; night: Window[] };
}

function riseSet(body: Body, observer: Observer, direction: 1 | -1, from: Date, limitDays: number): Date | null {
  const t = SearchRiseSet(body, observer, direction, from, limitDays);
  return t ? t.date : null;
}

export function computePanchang(date: LocalDate, location: PanchangLocation): DailyPanchang {
  const observer = new Observer(location.latitude, location.longitude, 0);
  const midnight = zonedTimeToUtc(date, 0, 0, location.timeZone);
  const nextMidnight = zonedTimeToUtc(addDays(date, 1), 0, 0, location.timeZone);

  const sunrise = riseSet(Body.Sun, observer, 1, midnight, 1);
  const sunset = sunrise ? riseSet(Body.Sun, observer, -1, sunrise, 1) : null;
  const nextSunrise = sunrise ? riseSet(Body.Sun, observer, 1, new Date(sunrise.getTime() + 60000), 1.5) : null;
  const moonriseRaw = riseSet(Body.Moon, observer, 1, midnight, 1);
  const moonsetRaw = riseSet(Body.Moon, observer, -1, midnight, 1);
  const inDay = (d: Date | null) => (d && d.getTime() < nextMidnight.getTime() ? d : null);

  // Panchang elements are taken from sunrise to the next sunrise.
  const from = MakeTime(sunrise ?? midnight);
  const to = MakeTime(nextSunrise ?? new Date(midnight.getTime() + DAY_MS));

  const tithi: TithiSpan[] = spansBetween(elongation, 12, 30, from, to).map((s) => ({
    ...tithiInfo(s.index),
    start: iso(s.start),
    end: iso(s.end),
  }));
  const nakshatra: Span[] = spansBetween(moonSidereal, NAK_SPAN, 27, from, to).map((s) => ({
    index: s.index,
    name: NAKSHATRAS[s.index],
    start: iso(s.start),
    end: iso(s.end),
  }));
  const yoga: Span[] = spansBetween(yogaSum, NAK_SPAN, 27, from, to).map((s) => ({
    index: s.index,
    name: YOGAS[s.index],
    start: iso(s.start),
    end: iso(s.end),
  }));
  const karana: Span[] = spansBetween(elongation, 6, 60, from, to).map((s) => ({
    index: s.index,
    name: karanaName(s.index + 1),
    start: iso(s.start),
    end: iso(s.end),
  }));

  const atSunrise = siderealSunMoon(from);
  const month = lunarMonthAt(from, tithi[0].pakshaKey);
  const shaka = date.month <= 4 && month.amantaIndex >= 9 ? date.year - 79 : date.year - 78;

  const weekday = weekdayOf(date);
  let muhurta: DailyPanchang["muhurta"] = { brahma: null, abhijit: null, rahuKaal: null, yamaganda: null, gulika: null };
  let chog: DailyPanchang["choghadiya"] = { day: [], night: [] };
  if (sunrise && sunset) {
    const dayMs = sunset.getTime() - sunrise.getTime();
    const mid = sunrise.getTime() + dayMs / 2;
    const make = (key: string, name: Name, quality: Window["quality"], range: { start: string; end: string }): Window => ({
      key, name, quality, ...range,
    });
    muhurta = {
      // Same convention as the Android app: 96 to 48 minutes before sunrise.
      brahma: make("brahma", { hi: "ब्रह्म मुहूर्त", en: "Brahma Muhurta" }, "good", {
        start: new Date(sunrise.getTime() - 96 * 60000).toISOString(),
        end: new Date(sunrise.getTime() - 48 * 60000).toISOString(),
      }),
      abhijit: make("abhijit", { hi: "अभिजित मुहूर्त", en: "Abhijit Muhurta" }, "good", {
        start: new Date(mid - dayMs / 30).toISOString(),
        end: new Date(mid + dayMs / 30).toISOString(),
      }),
      rahuKaal: make("rahu", { hi: "राहुकाल", en: "Rahu Kaal" }, "bad", segment(sunrise, sunset, RAHU_SEGMENT[weekday])),
      yamaganda: make("yamaganda", { hi: "यमगण्ड", en: "Yamaganda" }, "bad", segment(sunrise, sunset, YAMAGANDA_SEGMENT[weekday])),
      gulika: make("gulika", { hi: "गुलिक काल", en: "Gulika Kaal" }, "bad", segment(sunrise, sunset, GULIKA_SEGMENT[weekday])),
    };
    chog = {
      day: choghadiya(sunrise, sunset, CHOG_DAY_ORDER, CHOG_DAY_START[weekday]),
      night: nextSunrise ? choghadiya(sunset, nextSunrise, CHOG_NIGHT_ORDER, CHOG_NIGHT_START[weekday]) : [],
    };
  }

  return {
    date: isoDate(date),
    location,
    method: CALCULATION_METHOD,
    generatedAt: new Date().toISOString(),
    vara: VARAS[weekday],
    weekday,
    sunrise: sunrise?.toISOString() ?? null,
    sunset: sunset?.toISOString() ?? null,
    nextSunrise: nextSunrise?.toISOString() ?? null,
    moonrise: inDay(moonriseRaw)?.toISOString() ?? null,
    moonset: inDay(moonsetRaw)?.toISOString() ?? null,
    tithi,
    nakshatra,
    yoga,
    karana,
    month,
    ritu: RITUS[Math.floor(month.amantaIndex / 2)],
    sunRashi: RASHIS[Math.floor(atSunrise.sun / 30)],
    moonRashi: RASHIS[Math.floor(atSunrise.moon / 30)],
    vikramSamvat: shaka + 135,
    shakaSamvat: shaka,
    ayanamsaDeg: lahiriAyanamsa(from),
    muhurta,
    choghadiya: chog,
  };
}
