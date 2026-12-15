"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { twgs } from "@/lib/content/twgs";

const workLinks = [
  ...twgs.map((twg) => ({ name: twg.shortTitle, href: `/twgs/${twg.slug}` })),
  { name: "All working groups", href: "/twgs" },
];

const navLinks = [
  { name: "About CAC", href: "/about" },
  { name: "Our Work", href: "/twgs", children: workLinks },
  { name: "Insights", href: "/blog" },
  { name: "Events", href: "/events" },
  { name: "Get Involved", href: "/contact?intent=join" },
  { name: "Partner With Us", href: "/contact?intent=partner" },
];

export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleHashClick = (e, href) => {
    if (!href.includes("#")) return;
    const [path, hash] = href.split("#");
    const targetPath = path || "/";
    if (pathname === targetPath || (targetPath === "/" && pathname === "/")) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setMenuOpen(false);
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#") || href.includes("?")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--brand)] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <div
          className={`flex justify-center transition-all duration-300 ${
            scrolled ? "py-2" : "py-4"
          }`}
        >
          <Link href="/" aria-label="Collaborative Action for Childcare home">
            <Image
              src="/logos/cac-logos.png"
              alt="Collaborative Action for Childcare"
              width={300}
              height={120}
              className={`w-auto transition-all duration-300 ${
                scrolled ? "h-10" : "h-16 md:h-[4.5rem]"
              }`}
              priority
            />
          </Link>
        </div>

        <nav className="border-t border-black/10" aria-label="Primary">
          <div className="relative mx-auto max-w-7xl px-6">
            <div className="flex h-12 items-center justify-center md:h-14">
              <ul className="hidden items-center gap-1 lg:flex">
                {navLinks.map((link) => (
                  <li
                    key={link.name}
                    className="relative"
                    onMouseEnter={() =>
                      link.children && setOpenDropdown(link.name)
                    }
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {link.children ? (
                      <>
                        <Link
                          href={link.href}
                          onClick={(e) => handleHashClick(e, link.href)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${
                            isActive(link.href)
                              ? "text-[var(--brand)]"
                              : "text-[var(--charcoal)]/75 hover:text-[var(--brand)]"
                          }`}
                        >
                          {link.name}
                          <ChevronDown className="h-3.5 w-3.5" />
                        </Link>
                        {openDropdown === link.name && (
                          <ul className="absolute left-1/2 top-full z-20 min-w-56 -translate-x-1/2 rounded-2xl border border-black/8 bg-white py-2 shadow-lg">
                            {link.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="block px-4 py-2 text-sm text-[var(--charcoal)]/80 hover:bg-[var(--cream)] hover:text-[var(--brand)]"
                                >
                                  {child.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={(e) => handleHashClick(e, link.href)}
                        className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                          isActive(link.href)
                            ? "text-[var(--brand)]"
                            : "text-[var(--charcoal)]/75 hover:text-[var(--brand)]"
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="absolute right-6 flex items-center gap-3">
                <Link
                  href="/contact?intent=join"
                  className="hidden rounded-full bg-[var(--brand)] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)] sm:inline-flex"
                >
                  Join CAC
                </Link>
                <button
                  type="button"
                  className="text-[var(--charcoal)] lg:hidden"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  onClick={() => setMenuOpen(true)}
                >
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <div
        className={`transition-all duration-300 ${
          scrolled ? "h-[108px] md:h-[116px]" : "h-[148px] md:h-[164px]"
        }`}
        aria-hidden="true"
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="absolute right-0 top-0 h-full w-80 overflow-y-auto bg-white p-6 shadow-xl"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Menu</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-8 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        handleHashClick(e, link.href);
                        setMenuOpen(false);
                      }}
                      className={`block py-2 text-sm font-medium ${
                        isActive(link.href)
                          ? "font-semibold text-[var(--brand)]"
                          : "text-[var(--charcoal)]/80"
                      }`}
                    >
                      {link.name}
                    </Link>
                    {link.children && (
                      <ul className="mb-3 ml-3 space-y-1 border-l border-black/10 pl-3">
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMenuOpen(false)}
                              className="block py-1.5 text-sm text-[var(--charcoal)]/70"
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact?intent=join"
                onClick={() => setMenuOpen(false)}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white"
              >
                Join the Collaborative
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
