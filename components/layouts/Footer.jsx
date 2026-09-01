import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/content/site";

const cacLinks = [
  { name: "About", href: "/#about" },
  { name: "Our Work", href: "/twgs" },
  { name: "Events", href: "/events" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  const whatsappHref = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;

  return (
    <footer className="bg-[var(--charcoal)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build Africa&apos;s childcare future — together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Join a growing ecosystem of people and organisations working toward
            quality, affordable childcare for all.
          </p>
          <Link
            href="/contact?intent=join"
            className="mt-8 inline-flex rounded-full bg-[var(--brand)] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)]"
          >
            Join the Collaborative
          </Link>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="inline-flex items-center rounded-full bg-white px-5 py-2.5"
            >
              <Image
                src={siteConfig.logoPath}
                alt={siteConfig.name}
                width={160}
                height={60}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              A Uthabiti Africa initiative. CAC is a Pan-African platform for
              cooperation, co-creation, and learning.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              CAC
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {cacLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-[var(--brand)]">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              Connect
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-white/75">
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
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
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
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--brand)]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            A{" "}
            <a
              href="https://uthabitiafrica.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/80 hover:text-[var(--brand)]"
            >
              {siteConfig.hostedBy}
            </a>{" "}
            initiative
            {" · "}
            <a
              href="https://uthabitiafrica.org/platforms"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/80 hover:text-[var(--brand)]"
            >
              Platforms
            </a>
            {" · "}
            <a
              href="https://mamaplus.co.ke/join-network"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/80 hover:text-[var(--brand)]"
            >
              Join Caregiver Network
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
