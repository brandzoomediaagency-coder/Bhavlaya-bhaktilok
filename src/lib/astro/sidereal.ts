/**
 * Sidereal (nirayana) longitudes of the Sun and Moon.
 *
 * Method — identical to the BhaktiNagari Android engine (astrology/astronomy/*.kt):
 *  - Apparent geocentric tropical longitudes from Astronomy Engine 2.1.19 (MIT, cosinekitty):
 *    SunPosition() for the Sun, EclipticGeoMoon() for the Moon (true equinox of date).
 *  - Lahiri (Chitrapaksha) ayanamsa: Indian Calendar Reform Committee anchor
 *    23.245522556° mean at JD 2435553.5 TT (1956-03-21), carried forward with the
 *    IAU 1976 (Lieske) general precession in longitude, plus nutation in longitude
 *    (true ayanamsa), so nutation cancels in (tropical − ayanamsa).
 */
import { EclipticGeoMoon, SunPosition, e_tilt, MakeTime, type AstroTime } from "astronomy-engine";

const JD_J2000 = 2451545.0;
const JD_LAHIRI_EPOCH = 2435553.5;
const LAHIRI_MEAN_AT_EPOCH_DEG = 23.245522556;

export function norm360(deg: number): number {
  const x = deg % 360;
  return x < 0 ? x + 360 : x;
}

function accumulatedPrecessionDeg(jdTt: number): number {
  const t = (jdTt - JD_J2000) / 36525;
  return (5029.0966 * t + 1.11113 * t * t - 0.000006 * t * t * t) / 3600;
}

/** Julian day (TT) of an AstroTime. `time.tt` is days since J2000 TT. */
function jdTt(time: AstroTime): number {
  return time.tt + JD_J2000;
}

/** True Lahiri ayanamsa in degrees at the given time. */
export function lahiriAyanamsa(time: AstroTime): number {
  const mean = LAHIRI_MEAN_AT_EPOCH_DEG + accumulatedPrecessionDeg(jdTt(time)) - accumulatedPrecessionDeg(JD_LAHIRI_EPOCH);
  const dpsiArcsec = e_tilt(time).dpsi;
  return mean + dpsiArcsec / 3600;
}

export function toTime(instant: Date | AstroTime): AstroTime {
  return instant instanceof Date ? MakeTime(instant) : instant;
}

export function sunTropical(time: AstroTime): number {
  return norm360(SunPosition(time).elon);
}

export function moonTropical(time: AstroTime): number {
  return norm360(EclipticGeoMoon(time).lon);
}

export interface SiderealPair {
  sun: number;
  moon: number;
  ayanamsa: number;
}

export function siderealSunMoon(instant: Date | AstroTime): SiderealPair {
  const time = toTime(instant);
  const ayanamsa = lahiriAyanamsa(time);
  return {
    sun: norm360(sunTropical(time) - ayanamsa),
    moon: norm360(moonTropical(time) - ayanamsa),
    ayanamsa,
  };
}
