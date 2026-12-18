import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "संपादकीय नीति (Editorial Policy)",
  description: `${brandConfig.nameHi} पर सामग्री कैसे चुनी, जाँची, प्रकाशित और सुधारी जाती है।`,
  alternates: { canonical: "/editorial-policy" },
};

const sections: Array<{ title: string; body: string[] }> = [
  {
    title: "1. स्रोत और प्रमाण",
    body: [
      "हर मंत्र, श्लोक, स्तोत्र, आरती और चालीसा के साथ उसका स्रोत (ग्रंथ, रचयिता या परंपरा) दर्ज किया जाता है। जहाँ स्रोत की पुष्टि नहीं हो पाई, वहाँ पृष्ठ पर यह स्पष्ट लिखा जाता है।",
      "संस्कृत पाठ प्रकाशित करने से पहले उसे किसी मानक मुद्रित संस्करण से मिलाया जाता है। मिलान न होने तक पाठ समीक्षा में रहता है, प्रकाशित नहीं होता।",
    ],
  },
  {
    title: "2. तथ्य और आस्था में अंतर",
    body: [
      "ऐतिहासिक तथ्य, पौराणिक कथा और लोक-मान्यता को अलग-अलग लिखा जाता है।",
      "मंदिर के दर्शन-समय, पता और संपर्क केवल मंदिर या सरकारी स्रोत से लिए जाते हैं। जहाँ ऐसा स्रोत नहीं मिला, वहाँ समय नहीं दिखाया जाता।",
    ],
  },
  {
    title: "3. पंचांग और राशिफल",
    body: [
      "पंचांग हमारी अपनी गणना से बनता है; किस विधि और किस स्थान के लिए गणना हुई, यह हर पृष्ठ पर लिखा होता है।",
      "राशिफल परंपरागत ज्योतिष पर आधारित मार्गदर्शन है, वैज्ञानिक भविष्यवाणी नहीं। स्वास्थ्य, धन या कानून से जुड़े निर्णय विशेषज्ञ की सलाह से लें।",
    ],
  },
  {
    title: "4. चमत्कारिक दावे नहीं",
    body: [
      "हम किसी मंत्र, रत्न या पूजा से रोग-मुक्ति, धन-प्राप्ति या चमत्कार की गारंटी नहीं देते।",
    ],
  },
  {
    title: "5. सामग्री की स्थिति",
    body: [
      "हर सामग्री चार में से एक स्थिति में रहती है: प्रारूप (draft), समीक्षा (review), प्रकाशित (published) या संग्रहित (archived)। केवल प्रकाशित सामग्री साइट पर और खोज-इंजनों के लिए दिखती है।",
    ],
  },
  {
    title: "6. सुधार",
    body: [
      "कोई त्रुटि दिखे तो संपर्क पृष्ठ पर दिए माध्यम से बताइए। सुधार के बाद पृष्ठ पर संशोधन की तिथि बदल दी जाती है।",
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: "संपादकीय नीति" }]} />
      <header className="space-y-2 border-b border-stone-lighter pb-6">
        <h1 className="font-serif text-3xl sm:text-4xl text-maroon">संपादकीय नीति</h1>
        <p className="text-stone">{brandConfig.nameHi} पर सामग्री कैसे चुनी, जाँची और सुधारी जाती है।</p>
      </header>
      <div className="space-y-6 leading-relaxed">
        {sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="font-serif text-xl text-maroon">{section.title}</h2>
            {section.body.map((p) => (
              <p key={p} className="text-charcoal">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
