/** Classical Panchang names in Hindi (Devanagari) and English transliteration. */

export interface Name {
  hi: string;
  en: string;
}

const n = (hi: string, en: string): Name => ({ hi, en });

export const TITHI_IN_PAKSHA: Name[] = [
  n("प्रतिपदा", "Pratipada"), n("द्वितीया", "Dwitiya"), n("तृतीया", "Tritiya"), n("चतुर्थी", "Chaturthi"),
  n("पंचमी", "Panchami"), n("षष्ठी", "Shashthi"), n("सप्तमी", "Saptami"), n("अष्टमी", "Ashtami"),
  n("नवमी", "Navami"), n("दशमी", "Dashami"), n("एकादशी", "Ekadashi"), n("द्वादशी", "Dwadashi"),
  n("त्रयोदशी", "Trayodashi"), n("चतुर्दशी", "Chaturdashi"),
];
export const PURNIMA = n("पूर्णिमा", "Purnima");
export const AMAVASYA = n("अमावस्या", "Amavasya");

export const PAKSHA = { shukla: n("शुक्ल पक्ष", "Shukla Paksha"), krishna: n("कृष्ण पक्ष", "Krishna Paksha") };

export const NAKSHATRAS: Name[] = [
  n("अश्विनी", "Ashwini"), n("भरणी", "Bharani"), n("कृत्तिका", "Krittika"), n("रोहिणी", "Rohini"),
  n("मृगशिरा", "Mrigashira"), n("आर्द्रा", "Ardra"), n("पुनर्वसु", "Punarvasu"), n("पुष्य", "Pushya"),
  n("आश्लेषा", "Ashlesha"), n("मघा", "Magha"), n("पूर्वाफाल्गुनी", "Purva Phalguni"), n("उत्तराफाल्गुनी", "Uttara Phalguni"),
  n("हस्त", "Hasta"), n("चित्रा", "Chitra"), n("स्वाति", "Swati"), n("विशाखा", "Vishakha"),
  n("अनुराधा", "Anuradha"), n("ज्येष्ठा", "Jyeshtha"), n("मूल", "Mula"), n("पूर्वाषाढ़ा", "Purva Ashadha"),
  n("उत्तराषाढ़ा", "Uttara Ashadha"), n("श्रवण", "Shravana"), n("धनिष्ठा", "Dhanishtha"), n("शतभिषा", "Shatabhisha"),
  n("पूर्वाभाद्रपद", "Purva Bhadrapada"), n("उत्तराभाद्रपद", "Uttara Bhadrapada"), n("रेवती", "Revati"),
];

export const YOGAS: Name[] = [
  n("विष्कुम्भ", "Vishkambha"), n("प्रीति", "Priti"), n("आयुष्मान", "Ayushman"), n("सौभाग्य", "Saubhagya"),
  n("शोभन", "Shobhana"), n("अतिगण्ड", "Atiganda"), n("सुकर्मा", "Sukarma"), n("धृति", "Dhriti"),
  n("शूल", "Shula"), n("गण्ड", "Ganda"), n("वृद्धि", "Vriddhi"), n("ध्रुव", "Dhruva"),
  n("व्याघात", "Vyaghata"), n("हर्षण", "Harshana"), n("वज्र", "Vajra"), n("सिद्धि", "Siddhi"),
  n("व्यतीपात", "Vyatipata"), n("वरीयान", "Variyan"), n("परिघ", "Parigha"), n("शिव", "Shiva"),
  n("सिद्ध", "Siddha"), n("साध्य", "Sadhya"), n("शुभ", "Shubha"), n("शुक्ल", "Shukla"),
  n("ब्रह्म", "Brahma"), n("इन्द्र", "Indra"), n("वैधृति", "Vaidhriti"),
];

const MOVABLE_KARANAS: Name[] = [
  n("बव", "Bava"), n("बालव", "Balava"), n("कौलव", "Kaulava"), n("तैतिल", "Taitila"),
  n("गर", "Gara"), n("वणिज", "Vanija"), n("विष्टि (भद्रा)", "Vishti (Bhadra)"),
];
const FIXED_KARANAS: Record<number, Name> = {
  1: n("किंस्तुघ्न", "Kimstughna"),
  58: n("शकुनि", "Shakuni"),
  59: n("चतुष्पाद", "Chatushpada"),
  60: n("नाग", "Naga"),
};

/** Karana name for the half-tithi number 1–60. */
export function karanaName(num1To60: number): Name {
  return FIXED_KARANAS[num1To60] ?? MOVABLE_KARANAS[(num1To60 - 2) % 7];
}

export const VARAS: Name[] = [
  n("रविवार", "Sunday"), n("सोमवार", "Monday"), n("मंगलवार", "Tuesday"), n("बुधवार", "Wednesday"),
  n("गुरुवार", "Thursday"), n("शुक्रवार", "Friday"), n("शनिवार", "Saturday"),
];

/** Lunar months, Chaitra first. */
export const LUNAR_MONTHS: Name[] = [
  n("चैत्र", "Chaitra"), n("वैशाख", "Vaishakha"), n("ज्येष्ठ", "Jyeshtha"), n("आषाढ़", "Ashadha"),
  n("श्रावण", "Shravana"), n("भाद्रपद", "Bhadrapada"), n("आश्विन", "Ashwin"), n("कार्तिक", "Kartika"),
  n("मार्गशीर्ष", "Margashirsha"), n("पौष", "Pausha"), n("माघ", "Magha"), n("फाल्गुन", "Phalguna"),
];

/** Sidereal zodiac signs, Mesha first. */
export const RASHIS: Name[] = [
  n("मेष", "Mesha"), n("वृषभ", "Vrishabha"), n("मिथुन", "Mithuna"), n("कर्क", "Karka"),
  n("सिंह", "Simha"), n("कन्या", "Kanya"), n("तुला", "Tula"), n("वृश्चिक", "Vrishchika"),
  n("धनु", "Dhanu"), n("मकर", "Makara"), n("कुंभ", "Kumbha"), n("मीन", "Meena"),
];

/** Six seasons by lunar month pairs (Chaitra–Vaishakha = Vasanta …). */
export const RITUS: Name[] = [
  n("वसंत", "Vasanta"), n("ग्रीष्म", "Grishma"), n("वर्षा", "Varsha"),
  n("शरद", "Sharad"), n("हेमंत", "Hemanta"), n("शिशिर", "Shishira"),
];

export const CHOGHADIYA: Record<string, Name & { quality: "good" | "neutral" | "bad" }> = {
  udveg: { ...n("उद्वेग", "Udveg"), quality: "bad" },
  chal: { ...n("चर", "Chal"), quality: "neutral" },
  labh: { ...n("लाभ", "Labh"), quality: "good" },
  amrit: { ...n("अमृत", "Amrit"), quality: "good" },
  kaal: { ...n("काल", "Kaal"), quality: "bad" },
  shubh: { ...n("शुभ", "Shubh"), quality: "good" },
  rog: { ...n("रोग", "Rog"), quality: "bad" },
};
