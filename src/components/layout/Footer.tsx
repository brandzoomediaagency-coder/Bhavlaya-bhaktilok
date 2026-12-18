import Link from "next/link";
import { navigation, brandConfig } from "@/config/site";
import { configuredSocialLinks } from "@/config/brand";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PWAInstallButton } from "@/components/features/PWAInstallButton";
import { Smartphone, ExternalLink } from "lucide-react";
import { cacheLife } from "next/cache";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const socialLinks = configuredSocialLinks();

  return (
    <footer className="bg-cream border-t border-gold/20 text-charcoal pt-14 pb-24 lg:pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Android app — wallpapers, ringtones and offline features live only in the app */}
        <div className="bg-maroon text-brand-ivory rounded-2xl p-6 sm:p-8 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-brand-cream/90">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              {brandConfig.nameHi} Android ऐप
            </p>
            <h2 className="font-serif text-xl sm:text-2xl">
              भक्ति वॉलपेपर, रिंगटोन और ऑफ़लाइन पाठ — ऐप में
            </h2>
            <p className="text-sm text-brand-cream/85">
              वॉलपेपर, रिंगटोन, ऑफ़लाइन पाठ और दैनिक याद-सूचनाएँ केवल Android ऐप में उपलब्ध होंगी।
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            {brandConfig.playStoreUrl ? (
              <a
                href={brandConfig.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-ivory text-maroon font-semibold text-sm hover:bg-brand-cream"
              >
                Google Play पर देखें <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-gold text-brand-ivory font-semibold text-sm">
                ऐप जल्द आ रहा है
              </span>
            )}
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-gold/15">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="footer" showTagline={true} />

            <p className="text-stone text-sm leading-relaxed max-w-sm">
              {brandConfig.tagline}
            </p>
            <p className="text-xs text-stone/90 leading-relaxed max-w-sm">
              {brandConfig.heroDescriptionHi}
            </p>

            {socialLinks.length > 0 && (
              <ul className="flex flex-wrap gap-3 pt-2 text-sm">
                {socialLinks.map(([network, url]) => (
                  <li key={network}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-saffron hover:text-saffron-dark capitalize">
                      {network}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Devotional Column */}
          <div>
            <h2 className="font-serif font-bold text-maroon text-base mb-3 pb-1 border-b border-gold/20 inline-block">
              भक्ति संग्रह
            </h2>
            <ul className="space-y-2 text-sm text-stone">
              {navigation.footer.devotional.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-saffron transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Knowledge & Tools Column */}
          <div>
            <h2 className="font-serif font-bold text-maroon text-base mb-3 pb-1 border-b border-gold/20 inline-block">
              सनातन ज्ञान व साधन
            </h2>
            <ul className="space-y-2 text-sm text-stone">
              {navigation.footer.knowledge.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-saffron transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {(navigation.footer.tools || navigation.footer.explore || []).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-saffron transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Policies */}
          <div>
            <h2 className="font-serif font-bold text-maroon text-base mb-3 pb-1 border-b border-gold/20 inline-block">
              संस्था एवं नीतियां
            </h2>
            <ul className="space-y-2 text-sm text-stone">
              {navigation.footer.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-saffron transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <PWAInstallButton variant="footer" />
              </li>
            </ul>
          </div>
        </div>

        {/* Editorial Disclaimer */}
        <div className="py-4 text-xs text-stone/80 text-center leading-relaxed">
          <p>
            <strong>धार्मिक अस्वीकरण:</strong> {brandConfig.nameHi} पर प्रस्तुत मंत्र, पंचांग, व्रत कथा एवं विचार प्राचीन सनातन ग्रंथों एवं पारंपरिक मान्यताओं पर आधारित हैं। इन्हें व्यक्तिगत आस्था एवं विवेक के साथ अपनाएँ। यह सामग्री किसी भी चिकित्सा, वित्तीय या कानूनी सलाह का विकल्प नहीं है।
          </p>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-4 border-t border-gold/15 flex flex-col sm:flex-row justify-between items-center text-xs text-stone gap-3">
          <p>© <CopyrightYear /> {brandConfig.nameHi} ({brandConfig.name}). सर्वाधिकार सुरक्षित।</p>
          <p className="font-medium">{brandConfig.companyCredit}</p>
        </div>
      </div>
    </footer>
  );
}
