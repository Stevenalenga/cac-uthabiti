import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/content/site";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Get Involved", href: "/#join" },
  { name: "Technical Working Groups", href: "/twgs" },
  { name: "Events", href: "/events" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black/90 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="inline-flex items-center rounded-full bg-white px-6 py-3"
            >
              <Image
                src={siteConfig.logoPath}
                alt={siteConfig.name}
                width={160}
                height={60}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              The Collaborative Action for Childcare is a Pan-African platform
              advancing coordinated action towards quality, affordable
              childcare for all.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--brand)]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact Us
            </h3>

            <ul className="mt-4 space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[var(--brand)]" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2}
                  <span className="block">
                    {siteConfig.address.line3} {siteConfig.address.city}
                  </span>
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[var(--brand)]" />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="hover:text-white"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[var(--brand)]" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-10 border-t border-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Powered by{" "}
            <span className="font-medium text-white/80">
              {siteConfig.hostedBy}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
