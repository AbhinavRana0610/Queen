"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig, services } from "@/lib/data";

const baseNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", isDropdown: true },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
    setIsMobileServicesOpen(false);
  }

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsServicesDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const handleMouseEnterServices = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setIsServicesDropdownOpen(true);
  };

  const handleMouseLeaveServices = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsServicesDropdownOpen(false);
    }, 180);
  };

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
            <ul className="hidden lg:flex items-center gap-8">
              {baseNavLinks.map((link) => {
                const active = isActive(link.href);

                if (link.isDropdown) {
                  return (
                    <li
                      key={link.href}
                      className="relative"
                      onMouseEnter={handleMouseEnterServices}
                      onMouseLeave={handleMouseLeaveServices}
                    >
                      <div className="flex items-center gap-1">
                        <Link
                          href="/services"
                          className={`text-[13px] tracking-wide transition-all duration-200 py-2 inline-flex items-center gap-1.5 ${
                            active
                              ? "text-charcoal border-b border-charcoal font-medium"
                              : "text-charcoal/70 hover:text-charcoal"
                          }`}
                        >
                          {link.label}
                          <svg
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              isServicesDropdownOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                            />
                          </svg>
                        </Link>
                      </div>

                      {/* Desktop Services Dropdown (Exact match to reference style: clean rounded card, uppercase mono aesthetic) */}
                      <AnimatePresence>
                        {isServicesDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute top-full left-0 pt-2 z-50 pointer-events-auto"
                          >
                            <div className="bg-[#FAF8F5]/98 backdrop-blur-xl border border-beige/90 rounded-2xl shadow-[0_16px_40px_rgba(41,39,34,0.12)] p-3 text-charcoal w-max min-w-[340px] max-w-[420px] max-h-[calc(100vh-100px)] overflow-y-auto overscroll-contain">
                              <ul className="flex flex-col space-y-1">
                                {services.map((service) => {
                                  const isItemActive = pathname === `/services/${service.slug}`;
                                  return (
                                    <li key={service.slug}>
                                      <Link
                                        href={`/services/${service.slug}`}
                                        onClick={() => setIsServicesDropdownOpen(false)}
                                        className={`block py-2 px-3.5 rounded-xl font-display text-[15px] leading-snug tracking-normal transition-all duration-150 ${
                                          isItemActive
                                            ? "text-bronze font-medium bg-[#EFE9DF]/80"
                                            : "text-charcoal/85 hover:text-bronze hover:bg-[#EFE9DF]/60 font-normal"
                                        }`}
                                      >
                                        {service.title}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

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
              className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-[13px] text-white tracking-wide bg-[#5D3C18] border border-[#5D3C18] hover:bg-black hover:border-black transition-all duration-300 shadow-[0_2px_8px_rgba(93,60,24,0.25)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] rounded-full font-medium"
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
            className="fixed inset-0 z-40 bg-ivory flex flex-col justify-between pt-24 pb-8 px-6 lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="w-full max-w-sm mx-auto my-auto text-center">
              <ul className="space-y-4">
                {baseNavLinks.map((link, i) => {
                  if (link.isDropdown) {
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05, duration: 0.35 }}
                        className="border-y border-beige/60 py-3"
                      >
                        <div className="flex items-center justify-center gap-3">
                          <Link
                            href="/services"
                            className={`heading-sm ${
                              isActive("/services")
                                ? "text-charcoal font-medium"
                                : "text-charcoal/70"
                            }`}
                          >
                            Services
                          </Link>
                          <button
                            type="button"
                            onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                            className="p-1 rounded-full text-charcoal/60 hover:text-charcoal"
                            aria-label="Toggle all services list"
                          >
                            <svg
                              className={`w-4 h-4 transition-transform duration-300 ${
                                isMobileServicesOpen ? "rotate-180" : ""
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                          </button>
                        </div>

                        {/* Collapsible Mobile Sub-Menu with 14 Keywords */}
                        <AnimatePresence>
                          {isMobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden mt-3 pt-2 border-t border-beige/40 text-left"
                            >
                              <div className="flex flex-col space-y-1 max-h-[46vh] overflow-y-auto pr-1">
                                {services.map((service) => (
                                  <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    onClick={() => {
                                      setIsMobileMenuOpen(false);
                                      setIsMobileServicesOpen(false);
                                    }}
                                    className="block py-2 px-3 rounded-lg font-display text-[14.5px] text-charcoal/85 hover:text-bronze hover:bg-beige/40 transition-colors"
                                  >
                                    {service.title}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.35 }}
                    >
                      <Link
                        href={link.href}
                        className={`heading-sm transition-colors duration-300 ${
                          isActive(link.href)
                            ? "text-charcoal font-medium"
                            : "text-charcoal/50 hover:text-charcoal"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Mobile CTA */}
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 text-xs uppercase tracking-widest bg-[#5D3C18] text-white hover:bg-black transition-all duration-300 rounded-full shadow-md font-medium"
                >
                  Discuss Your Project &rarr;
                </Link>
              </div>

              {/* Mobile Contact Quick Links */}
              <div className="mt-6 space-y-1.5 text-xs text-charcoal/60">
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
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
