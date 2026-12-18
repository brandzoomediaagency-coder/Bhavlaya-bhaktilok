import Image from "next/image";
import Link from "next/link";
import { brandConfig } from "@/config/brand";

interface BrandLogoProps {
  variant?: "full" | "compact" | "icon-only" | "footer";
  theme?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
  href?: string;
}

/**
 * BhaktiNagari logo: the temple-gateway, diya and lotus emblem (shared with the Android app,
 * public/brand/logo-symbol*.svg) beside a live-text wordmark so it stays crisp and readable
 * by screen readers and search engines.
 */
export function BrandLogo({
  variant = "full",
  theme = "dark",
  showTagline = true,
  className = "",
  href = "/",
}: BrandLogoProps) {
  const onDark = theme === "light";
  const symbolSrc = onDark ? "/brand/logo-symbol-dark.svg" : "/brand/logo-symbol.svg";
  const symbolSize = variant === "footer" ? 52 : 44;

  const symbol = (
    <Image
      src={symbolSrc}
      alt=""
      width={symbolSize}
      height={symbolSize}
      unoptimized
      priority={variant === "full"}
      className="shrink-0"
    />
  );

  if (variant === "icon-only") {
    return href ? (
      <Link href={href} className={`inline-flex ${className}`} aria-label={`${brandConfig.nameHi} (${brandConfig.name}) मुखपृष्ठ`}>
        {symbol}
      </Link>
    ) : (
      <span className={`inline-flex ${className}`}>{symbol}</span>
    );
  }

  const content = (
    <span className={`flex items-center gap-2.5 select-none ${className}`}>
      {symbol}
      <span className="flex flex-col">
        <span className="flex items-baseline gap-2">
          <span
            className={`font-serif text-[1.55rem] leading-none ${onDark ? "text-brand-ivory" : "text-maroon"}`}
          >
            {brandConfig.nameHi}
          </span>
          <span
            className={`hidden sm:inline text-[11px] font-semibold tracking-[0.18em] uppercase leading-none ${
              onDark ? "text-brand-ivory/80" : "text-gold"
            }`}
          >
            {brandConfig.name}
          </span>
        </span>
        {showTagline && variant !== "compact" && (
          <span
            className={`text-[11px] mt-1 leading-none ${onDark ? "text-brand-ivory/75" : "text-stone"}`}
          >
            {variant === "footer" ? brandConfig.tagline : brandConfig.taglineHi}
          </span>
        )}
      </span>
    </span>
  );

  return href ? (
    <Link
      href={href}
      className="inline-flex transition-opacity hover:opacity-90"
      aria-label={`${brandConfig.nameHi} (${brandConfig.name}) मुखपृष्ठ`}
    >
      {content}
    </Link>
  ) : (
    content
  );
}
