"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/data";

export function FloatingActions() {
  const [activeModal, setActiveModal] = useState<"whatsapp" | "gmail" | null>(null);

  // WhatsApp form state
  const [waName, setWaName] = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [waMessage, setWaMessage] = useState("");
  const [waError, setWaError] = useState("");
  const [waSubmitted, setWaSubmitted] = useState(false);

  // Gmail form state
  const [gmName, setGmName] = useState("");
  const [gmEmail, setGmEmail] = useState("");
  const [gmPhone, setGmPhone] = useState("");
  const [gmMessage, setGmMessage] = useState("");
  const [gmError, setGmError] = useState("");
  const [gmSubmitted, setGmSubmitted] = useState(false);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleModal = (modal: "whatsapp" | "gmail") => {
    setActiveModal((prev) => (prev === modal ? null : modal));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waName.trim() || !waPhone.trim()) {
      setWaError("Please enter both your name and phone number.");
      return;
    }
    setWaError("");
    setWaSubmitted(true);

    const messageText = `Hello Quintessence Atelier!
Name: ${waName.trim()}
Phone: ${waPhone.trim()}
${waMessage.trim() ? `Project Brief: ${waMessage.trim()}` : "I would like to inquire about your interior design & 3D visualisation services."}`;

    const url = `https://wa.me/919654042979?text=${encodeURIComponent(messageText)}`;

    setTimeout(() => {
      window.open(url, "_blank");
      setTimeout(() => {
        setActiveModal(null);
        setWaSubmitted(false);
        setWaName("");
        setWaPhone("");
        setWaMessage("");
      }, 1000);
    }, 400);
  };

  const handleGmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gmName.trim() || !gmEmail.trim() || !gmMessage.trim()) {
      setGmError("Please fill in your name, email, and message.");
      return;
    }
    setGmError("");
    setGmSubmitted(true);

    const subject = `Design Enquiry from ${gmName.trim()} — Quintessence Atelier`;
    const body = `Hello Radhika & Quintessence Atelier Team,

Name: ${gmName.trim()}
Email: ${gmEmail.trim()}
${gmPhone.trim() ? `Phone: ${gmPhone.trim()}\n` : ""}
Message / Project Details:
${gmMessage.trim()}

Sent from Quintessence Atelier Website.`;

    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setTimeout(() => {
        setActiveModal(null);
        setGmSubmitted(false);
        setGmName("");
        setGmEmail("");
        setGmPhone("");
        setGmMessage("");
      }, 1000);
    }, 400);
  };

  return (
    <>
      {/* Background overlay when popup is open */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-[3px]"
            onClick={() => setActiveModal(null)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Centered Modal Forms */}
      <AnimatePresence mode="wait">
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            {activeModal === "whatsapp" && (
              <motion.div
                key="whatsapp-modal"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ type: "spring", damping: 26, stiffness: 350 }}
                className="pointer-events-auto w-full max-w-[390px] rounded-2xl bg-white shadow-[0_25px_70px_rgba(0,0,0,0.35)] border border-[#E8E2D9] overflow-hidden text-charcoal font-sans max-h-[90vh] flex flex-col"
                role="dialog"
                aria-modal="true"
                aria-labelledby="wa-modal-title"
              >
            {/* Header */}
            <div className="bg-[#25D366] text-white p-4.5 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <h3 id="wa-modal-title" className="font-semibold text-sm leading-tight">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-[11px] text-white/90">Quintessence Atelier • Online</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-5">
              {waSubmitted ? (
                <div className="py-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/15 text-[#25D366] mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-medium text-sm text-charcoal mb-1">Redirecting to WhatsApp...</h4>
                  <p className="text-xs text-charcoal/60">Your message is prepared for Radhika k Rawat.</p>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppSubmit} className="space-y-3.5">
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    Share your details below to start an instant WhatsApp conversation with our studio.
                  </p>

                  {waError && (
                    <div className="text-[12px] bg-red-50 text-red-600 px-3 py-1.5 rounded border border-red-200">
                      {waError}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={waName}
                      onChange={(e) => setWaName(e.target.value)}
                      placeholder="e.g. Radhika Sharma"
                      className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={waPhone}
                      onChange={(e) => setWaPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Project Requirement (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={waMessage}
                      onChange={(e) => setWaMessage(e.target.value)}
                      placeholder="e.g. 3BHK interior design or 3D visualisation..."
                      className="w-full text-sm px-3.5 py-2 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-medium text-xs sm:text-sm tracking-wide rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:shadow active:scale-[0.99]"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>Start WhatsApp Chat ↗</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}

            {activeModal === "gmail" && (
              <motion.div
                key="gmail-modal"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ type: "spring", damping: 26, stiffness: 350 }}
                className="pointer-events-auto w-full max-w-[390px] rounded-2xl bg-white shadow-[0_25px_70px_rgba(0,0,0,0.35)] border border-[#E8E2D9] overflow-hidden text-charcoal font-sans max-h-[90vh] flex flex-col"
                role="dialog"
                aria-modal="true"
                aria-labelledby="gm-modal-title"
              >
            {/* Header */}
            <div className="bg-[#EA4335] text-white p-4.5 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                  </svg>
                </div>
                <div>
                  <h3 id="gm-modal-title" className="font-semibold text-sm leading-tight">
                    Send an Email
                  </h3>
                  <p className="text-[11px] text-white/90">quintessence.info18@gmail.com</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-5">
              {gmSubmitted ? (
                <div className="py-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#EA4335]/15 text-[#EA4335] mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-medium text-sm text-charcoal mb-1">Opening Email Client...</h4>
                  <p className="text-xs text-charcoal/60">Your enquiry has been formatted and ready to send.</p>
                </div>
              ) : (
                <form onSubmit={handleGmailSubmit} className="space-y-3.5">
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    Drop us a message and Principal Designer Radhika k Rawat will get back to you shortly.
                  </p>

                  {gmError && (
                    <div className="text-[12px] bg-red-50 text-red-600 px-3 py-1.5 rounded border border-red-200">
                      {gmError}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={gmName}
                      onChange={(e) => setGmName(e.target.value)}
                      placeholder="e.g. Radhika Sharma"
                      className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#EA4335] focus:ring-1 focus:ring-[#EA4335] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={gmEmail}
                      onChange={(e) => setGmEmail(e.target.value)}
                      placeholder="e.g. radhika@example.com"
                      className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#EA4335] focus:ring-1 focus:ring-[#EA4335] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={gmPhone}
                      onChange={(e) => setGmPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#EA4335] focus:ring-1 focus:ring-[#EA4335] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-charcoal/70 tracking-wider mb-1">
                      Message / Project Brief <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={gmMessage}
                      onChange={(e) => setGmMessage(e.target.value)}
                      placeholder="Describe your space or project vision..."
                      className="w-full text-sm px-3.5 py-2 rounded-lg border border-[#DED7CE] bg-[#FBF9F6] focus:bg-white focus:border-[#EA4335] focus:ring-1 focus:ring-[#EA4335] outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-[#EA4335] hover:bg-[#d93025] text-white font-medium text-xs sm:text-sm tracking-wide rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:shadow active:scale-[0.99]"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                    </svg>
                    <span>Send Message via Gmail ↗</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
          </div>
        )}
      </AnimatePresence>

      {/* Floating Buttons Column */}
      <div
        aria-label="Quick contact and social links"
        className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5 sm:gap-3 md:bottom-6 md:right-6 pointer-events-auto"
      >
        {/* 1. WhatsApp Button (Opens Quick Form) */}
        <button
          type="button"
          onClick={() => toggleModal("whatsapp")}
          aria-expanded={activeModal === "whatsapp"}
          aria-label="Chat on WhatsApp"
          className={`group relative w-11 h-11 md:w-12 md:h-12 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 ${
            activeModal === "whatsapp" ? "ring-4 ring-[#25D366]/40 scale-105" : ""
          }`}
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden rounded bg-charcoal/90 px-2.5 py-1 text-[11px] font-medium text-ivory shadow-md whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:block group-hover:opacity-100 z-50">
            WhatsApp Form
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 md:w-6 md:h-6"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </button>

        {/* 2. Instagram Button (Direct link) */}
        <a
          href={siteConfig.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow on Instagram"
          className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white shadow-[0_8px_20px_rgba(214,36,159,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 hover:opacity-95"
          style={{
            background:
              "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)",
          }}
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden rounded bg-charcoal/90 px-2.5 py-1 text-[11px] font-medium text-ivory shadow-md whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:block group-hover:opacity-100 z-50">
            Instagram
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 md:w-6 md:h-6 text-white"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth="2" />
          </svg>
        </a>

        {/* 3. Behance Button (Direct link) */}
        <a
          href={siteConfig.behance}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Portfolio on Behance"
          className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden shadow-[0_8px_20px_rgba(0,87,255,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center bg-[#0057ff]"
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden rounded bg-charcoal/90 px-2.5 py-1 text-[11px] font-medium text-ivory shadow-md whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:block group-hover:opacity-100 z-50">
            Behance Portfolio
          </span>
          <Image
            src="/behance.avif"
            alt="Behance"
            width={48}
            height={48}
            className="w-full h-full object-cover select-none pointer-events-none"
            priority
          />
        </a>

        {/* 4. Gmail Button (Opens Quick Form) */}
        <button
          type="button"
          onClick={() => toggleModal("gmail")}
          aria-expanded={activeModal === "gmail"}
          aria-label="Send an Email via Gmail"
          className={`group relative w-11 h-11 md:w-12 md:h-12 bg-[#EA4335] hover:bg-[#d93025] text-white rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(234,67,53,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 ${
            activeModal === "gmail" ? "ring-4 ring-[#EA4335]/40 scale-105" : ""
          }`}
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden rounded bg-charcoal/90 px-2.5 py-1 text-[11px] font-medium text-ivory shadow-md whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:block group-hover:opacity-100 z-50">
            Gmail Form
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 md:w-5.5 md:h-5.5 text-white"
          >
            <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
          </svg>
        </button>
      </div>
    </>
  );
}

// Keep backwards-compatible export
export { FloatingActions as WhatsAppButton };
