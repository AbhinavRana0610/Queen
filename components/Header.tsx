"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_0_#E6DED2]"
            : "bg-transparent"
        }`}
      >
        <div className="container-wide">
          <nav
            className="flex items-center justify-between h-18 lg:h-20"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              href="/"
              className="relative z-50 flex items-center gap-3"
              aria-label={`${siteConfig.name} — Home`}
            >
              <Image
                src="/Logo Final.png"
                alt={`${siteConfig.name} monogram`}
                width={36}
                height={36}
                className="w-8 h-8 lg:w-9 lg:h-9 object-contain"
                priority
              />
              <span className="font-display text-lg lg:text-xl text-charcoal tracking-normal">
                Quintessence Atelier
              </span>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-9">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`text-[13px] tracking-wide transition-all duration-200 py-1 ${
                        active
                          ? "text-charcoal border-b border-charcoal font-medium"
                          : "text-charcoal/70 hover:text-charcoal"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-[13px] text-charcoal tracking-wide bg-white/70 backdrop-blur-sm border border-charcoal/40 hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-all shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            >
              Discuss Your Project
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="relative z-50 lg:hidden flex flex-col justify-center items-center w-10 h-10"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`block w-5 h-[1.5px] bg-charcoal transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "rotate-45 translate-y-[1px]"
                    : "-translate-y-1"
                }`}
              />
              <span
                className={`block w-5 h-[1.5px] bg-charcoal transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "-rotate-45 -translate-y-[0.5px]"
                    : "translate-y-1"
                }`}
              />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ivory flex flex-col justify-center items-center lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="text-center">
              <ul className="space-y-6">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className={`heading-md transition-colors duration-300 ${
                        isActive(link.href)
                          ? "text-charcoal"
                          : "text-charcoal/50 hover:text-charcoal"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-10"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide border border-charcoal/20 hover:bg-charcoal hover:text-ivory transition-all duration-300"
                >
                  Discuss Your Project
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-10 space-y-2 text-sm text-charcoal/50"
              >
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="block hover:text-charcoal transition-colors"
                >
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block hover:text-charcoal transition-colors"
                >
                  {siteConfig.email}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
