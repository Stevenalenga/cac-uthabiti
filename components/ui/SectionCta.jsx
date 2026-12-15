import Link from "next/link";
import { siteConfig } from "@/lib/content/site";

export default function SectionCta({
  heading,
  text,
  href = "/contact?intent=join",
  label = "Get involved",
  showMailto = false,
  variant = "cream",
}) {
  const isDark = variant === "brand" || variant === "dark";

  const wrapClass =
    variant === "brand"
      ? "bg-[var(--brand)] text-white"
      : variant === "dark"
        ? "bg-[var(--charcoal)] text-white"
        : "bg-[var(--cream)] text-[var(--charcoal)]";

  const bodyClass = isDark ? "text-white/90" : "text-[var(--muted)]";

  const buttonClass = isDark
    ? "bg-white text-[var(--brand)] hover:bg-white/90"
    : "bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]";

  const mailClass = isDark
    ? "text-white/90 hover:text-white"
    : "text-[var(--brand)] hover:underline";

  return (
    <div className={`rounded-[1.75rem] px-8 py-10 text-center ${wrapClass}`}>
      {heading ? (
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading}
        </h2>
      ) : null}
      {text ? (
        <p className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed ${bodyClass}`}>
          {text}
        </p>
      ) : null}
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={href}
          className={`inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition ${buttonClass}`}
        >
          {label}
        </Link>
        {showMailto ? (
          <a href={`mailto:${siteConfig.email}`} className={`text-sm font-medium ${mailClass}`}>
            Or email {siteConfig.email}
          </a>
        ) : null}
      </div>
    </div>
  );
}
