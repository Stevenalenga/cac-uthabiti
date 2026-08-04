import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black/90 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        
        <div className="grid gap-12 md:grid-cols-3">
          
          {/* BRAND */}
          <div>
            <div className="inline-flex items-center rounded-full bg-white px-6 py-3">
                <Image
                    src="/logos/cac-logos.png"
                    alt="Collaborative Action for Childcare"
                    width={160}
                    height={60}
                    className="h-10 w-auto"
                />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              The Collaborative Action for Childcare is a Pan-African platform
              advancing coordinated action towards quality, affordable
              childcare for all.
            </p>
          </div>
          
          {/* QUICK LINKS */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#e54c32]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#join" className="hover:text-[#e54c32]">
                  Get Involved
                </Link>
              </li>
              <li>
                <Link href="#twgs" className="hover:text-[#e54c32]">
                  Technical Working Groups
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#e54c32]">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#e54c32]">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e54c32]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact Us
            </h3>

            <ul className="mt-4 space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#e54c32] mt-0.5" />
                <span>
                  Mwaka Estate, House 3431, Suna Close, Dagoretti Corner
                  <span className="block">
                    P.O. Box 3493 City Square 00200 Nairobi, Kenya
                  </span>
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#e54c32]" />
                <a href="tel:+254714262626" className="hover:text-white">
                  (+254) 714-262-626
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#e54c32]" />
                <a
                  href="mailto:cac@uthabitiafrica.org"
                  className="hover:text-white"
                >
                  cac@uthabitiafrica.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-10 border-t border-white/10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Collaborative Action for Childcare.
            All rights reserved.
          </p>
          <p>
            Powered by{" "}
            <span className="text-white/80 font-medium">
              Uthabiti Africa
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}