// BhaktiNagari — central brand and domain configuration.
// Every brand- or domain-dependent value lives here so the rest of the site never hardcodes them.

export interface BrandConfig {
  name: string;
  nameHi: string;
  tagline: string;
  taglineHi: string;
  heroHeadingHi: string;
  heroDescriptionHi: string;
  description: string;
  descriptionHi: string;
  category: string;
  /** Former brand names, kept for search ("alternateName") and redirects. */
  formerNames: string[];
  activeDomain: string;
  companyName: string;
  companyCredit: string;
  companyCreditHi: string;
  /** Public support email. Empty until the owner confirms a real, monitored address. */
  supportEmail: string;
  appDisplayName: string;
  /** Android application ID. Must never change. */
  androidAppId: string;
  /** Google Play listing. Empty until the app is actually published. */
  playStoreUrl: string;
  locale: string;
  language: string;
  themeColor: string;
  /** Official social profiles. Only add a profile once the owner confirms it exists. */
  social: Partial<Record<"youtube" | "facebook" | "instagram" | "telegram" | "whatsapp" | "x", string>>;
}

/** The deployment's permanent address. Never changed without the owner's approval. */
const PERMANENT_DOMAIN = "https://bhavlaya-bhaktilok.vercel.app";

function resolveActiveDomain(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_SITE_DOMAIN,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    const value = raw.trim().replace(/\/+$/, "");
    if (!value) continue;
    // A localhost address must never leak into canonical/OG tags of a deployed build.
    if (/localhost|127\.0\.0\.1/.test(value) && process.env.VERCEL) continue;
    return value.startsWith("http") ? value : `https://${value}`;
  }
  return PERMANENT_DOMAIN;
}

export const brandConfig: BrandConfig = {
  name: "BhaktiNagari",
  nameHi: "भक्तिनगरी",
  tagline: "Your Own World of Devotion, Wisdom & Faith.",
  taglineHi: "भक्ति, ज्ञान और आस्था का अपना संसार।",
  heroHeadingHi: "भक्तिनगरी में आपका स्वागत है",
  heroDescriptionHi:
    "भजन, मंत्र, आरती, चालीसा, मंदिर, पंचांग, व्रत-त्योहार और सनातन ज्ञान — सरल हिंदी में, स्रोत के साथ, एक ही स्थान पर।",

  description:
    "BhaktiNagari is a Sanatan Dharma devotional platform: bhajans, mantras, aarti, chalisa, temples, Panchang, festivals and spiritual knowledge in Hindi and English.",
  descriptionHi:
    "भक्तिनगरी पर पढ़ें भजन, आरती, मंत्र, चालीसा, दैनिक पंचांग, व्रत-त्योहार, मंदिर और सनातन धर्मग्रंथ — सरल हिंदी में।",

  category: "Sanatan Dharma, devotional content and spiritual knowledge",
  formerNames: ["Bhavlaya", "भावलय"],

  activeDomain: resolveActiveDomain(),

  companyName: "Code Crew Labs",
  companyCredit: "A Code Crew Labs Product",
  companyCreditHi: "Code Crew Labs द्वारा विकसित",
  supportEmail: "",

  appDisplayName: "BhaktiNagari",
  androidAppId: "com.codecrewlabs.bhavlaya",
  playStoreUrl: "",

  locale: "hi_IN",
  language: "hi",
  themeColor: "#39251F",

  social: {},
};

/** Social profiles that have actually been configured, as [network, url] pairs. */
export function configuredSocialLinks(): Array<[string, string]> {
  return Object.entries(brandConfig.social).filter((entry): entry is [string, string] => Boolean(entry[1]));
}

export function getCitationString(title: string, path: string = ""): string {
  const url = `${brandConfig.activeDomain}${path}`;
  return `स्रोत: ${brandConfig.nameHi} (${brandConfig.name}) — ${url}`;
}
