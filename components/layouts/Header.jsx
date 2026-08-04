"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Get Involved", href: "#join" },
  { name: "Technical Working Groups", href: "#twgs" },
  { name: "Events", href: "/events" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle nav clicks
  const handleNavClick = (href) => {
    if (href.startsWith("#")) {
      // Anchor link
      if (pathname !== "/") {
        // Redirect to home with hash
        router.push(`/${href}`);
      } else {
        // On homepage, smooth scroll
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      // Normal page navigation
      router.push(href);
    }
    setMenuOpen(false); // close mobile menu
  };

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full bg-white transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        {/* Top banner */}
        <div
          className={`bg-[#e54c32] text-center text-xs font-medium text-white transition-all duration-300 ${
            scrolled ? "h-0 overflow-hidden py-0" : "py-2"
          }`}
        >
          Accelerating quality, affordable childcare for all in Africa
        </div>

        {/* Logo */}
        <div
          className={`flex justify-center transition-all duration-300 ${
            scrolled ? "py-2" : "py-6"
          }`}
        >
          <Image
            src="/logos/cac-logos.png"
            alt="Collaborative Action for Childcare"
            width={300}
            height={120}
            className={`w-auto transition-all duration-300 ${
              scrolled ? "h-10" : "h-16"
            }`}
            priority
          />
        </div>

        {/* Nav */}
        <nav className="border-t border-black/10">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex h-14 items-center justify-center">
              {/* Desktop nav */}
              <ul className="hidden md:flex gap-8">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className={`text-sm font-medium transition ${
                        isActive(link.href)
                          ? "text-[#e54c32]"
                          : "text-black/70 hover:text-[#e54c32]"
                      }`}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Mobile menu button */}
              <button
                className="ml-auto md:hidden text-black/70"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-[220px] md:h-[240px]" />

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50">
          <div className="absolute right-0 top-0 h-full w-72 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Menu</span>
              <button onClick={() => setMenuOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-8 space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`block text-sm font-medium w-full text-left cursor-default ${
                      isActive(link.href)
                        ? "text-[#e54c32] font-semibold cursor-pointer"
                        : "text-black/70 hover:text-[#e54c32] cursor-pointer"
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}