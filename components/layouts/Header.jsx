"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Get Involved", href: "/#join" },
  { name: "TWGs", href: "/twgs" },
  { name: "Events", href: "/events" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    if (href.startsWith("/#")) return false;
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
        className={`fixed top-0 z-50 w-full bg-white transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div
          className={`bg-[var(--brand)] text-center text-xs font-medium text-white transition-all duration-300 ${
            scrolled ? "h-0 overflow-hidden py-0" : "py-2"
          }`}
        >
          Accelerating quality, affordable childcare for all in Africa
        </div>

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
                scrolled ? "h-9" : "h-14"
              }`}
              priority
            />
          </Link>
        </div>

        <nav className="border-t border-black/10" aria-label="Primary">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex h-12 items-center justify-center md:h-14">
              <ul className="hidden md:flex gap-7">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleHashClick(e, link.href)}
                      className={`text-sm font-medium transition ${
                        isActive(link.href)
                          ? "text-[var(--brand)]"
                          : "text-black/70 hover:text-[var(--brand)]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="ml-auto text-black/70 md:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <div
        className={`transition-all duration-300 ${
          scrolled ? "h-[120px] md:h-[128px]" : "h-[168px] md:h-[180px]"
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
              className="absolute right-0 top-0 h-full w-72 bg-white p-6 shadow-xl"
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

              <ul className="mt-8 space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        handleHashClick(e, link.href);
                        setMenuOpen(false);
                      }}
                      className={`block text-sm font-medium ${
                        isActive(link.href)
                          ? "font-semibold text-[var(--brand)]"
                          : "text-black/70 hover:text-[var(--brand)]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
