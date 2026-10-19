"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, founder } from "@/lib/data";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-charcoal text-ivory/80" role="contentinfo">
      <div className="container-wide py-16 lg:py-24">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 mb-2">
              <Image
                src="/Logo Final.png"
                alt={`${siteConfig.name} monogram`}
                width={32}
                height={32}
                className="w-7 h-7 invert"
              />
              <span className="font-display text-xl text-ivory tracking-tight">
                Quintessence
              </span>
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-ivory/40 font-mono mb-3">
              {siteConfig.tagline}
            </p>
            <p className="text-ivory/50 text-sm leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <p className="text-xs text-ivory/40 mt-4">
              Led by {founder.name} &mdash; {founder.role}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="label-sm text-ivory/40 mb-5">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="label-sm text-ivory/40 mb-5">Get in Touch</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  Behance ({siteConfig.behanceDisplay}) ↗
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  WhatsApp ({siteConfig.phoneRaw}) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="rule-dark mt-12 lg:mt-16" />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-6">
          <p className="text-xs text-ivory/30">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-ivory/30">
            {siteConfig.tagline} &bull; Crafted with care for spaces that matter.
          </p>
        </div>
      </div>
    </footer>
  );
}
