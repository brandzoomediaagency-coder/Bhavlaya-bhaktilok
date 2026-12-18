import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { brandConfig } from "@/config/brand";
import { Mail, BookOpenCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "संपर्क करें",
  description: `${brandConfig.nameHi} (${brandConfig.name}) से संपर्क, सामग्री सुधार और सुझाव भेजने की जानकारी।`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const email = brandConfig.supportEmail;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: "संपर्क करें" }]} />

      <header className="space-y-3">
        <h1 className="font-serif text-3xl sm:text-4xl text-maroon">संपर्क करें</h1>
        <p className="text-stone">
          सामग्री में सुधार, किसी मंत्र या भजन के पाठ में त्रुटि, कॉपीराइट से जुड़ा प्रश्न या कोई सुझाव — हमें बताइए।
        </p>
      </header>

      <section className="bg-cream border border-stone-lighter rounded-2xl p-6 space-y-3">
        <h2 className="font-serif text-xl text-maroon flex items-center gap-2">
          <Mail className="w-5 h-5 text-saffron" aria-hidden="true" /> ईमेल
        </h2>
        {email ? (
          <p>
            <a href={`mailto:${email}`} className="text-saffron underline underline-offset-4 hover:text-saffron-dark">
              {email}
            </a>
          </p>
        ) : (
          <p className="text-stone">
            आधिकारिक संपर्क ईमेल अभी प्रकाशित नहीं हुआ है। इसे जाँचने के बाद यहीं जोड़ा जाएगा।
          </p>
        )}
      </section>

      <section className="bg-cream border border-stone-lighter rounded-2xl p-6 space-y-3">
        <h2 className="font-serif text-xl text-maroon flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5 text-sage" aria-hidden="true" /> सुधार भेजते समय
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-stone">
          <li>पृष्ठ का पता (लिंक) लिखें।</li>
          <li>गलत पंक्ति और सही पाठ दोनों लिखें।</li>
          <li>यदि संभव हो तो ग्रंथ, अध्याय या श्लोक का संदर्भ दें।</li>
        </ul>
        <p className="text-sm text-stone">
          हम सामग्री कैसे जाँचते हैं, यह{" "}
          <Link href="/editorial-policy" className="text-saffron underline underline-offset-4">
            संपादकीय नीति
          </Link>{" "}
          में लिखा है।
        </p>
      </section>
    </div>
  );
}
