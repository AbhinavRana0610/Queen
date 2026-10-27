"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/data";

const projectTypes = [
  "Residential Interior Design",
  "Commercial Interior Design",
  "Space Planning and Layout Design",
  "Concept Development and Design Consultation",
  "3D Interior Visualisation and Rendering",
  "Furniture Design and Custom Furniture Detailing",
  "Ceiling, Lighting and False Ceiling Design",
  "Material, Finish and Colour Selection",
  "Detailed Working Drawings and Design Documentation",
  "Interior Styling and Design Coordination",
  "Interior Execution Support",
  "Turnkey projects",
  "Exterior design",
  "Facade designing",
];

const timelineOptions = [
  "Immediate (Within 1 month)",
  "1 — 3 months",
  "3 — 6 months",
  "Flexible / Concept stage",
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: projectTypes[0],
    location: "",
    timeline: timelineOptions[1],
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Simulate submission or handle API / Formspree if endpoint is provided
      await new Promise((resolve) => setTimeout(resolve, 900));
      setIsSubmitted(true);
    } catch {
      setErrorMessage("Something went wrong while submitting. Please try emailing us directly or contacting via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-beige/80 p-8 lg:p-12 rounded-sm shadow-sm">
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-beige/40 flex items-center justify-center text-bronze">
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <h3 className="heading-md mb-3">Enquiry Received</h3>
            <p className="text-charcoal/70 text-sm leading-relaxed max-w-md mx-auto mb-8">
              Thank you for contacting Quintessence Atelier. Radhika and our team have received your details and will be in touch within 24 to 48 hours to discuss your project vision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    projectType: projectTypes[0],
                    location: "",
                    timeline: timelineOptions[1],
                    message: "",
                  });
                }}
                className="text-xs uppercase tracking-widest text-charcoal/60 hover:text-charcoal py-2 px-4 transition-colors link-underline"
              >
                Send another enquiry
              </button>
              <a
                href={`https://wa.me/${siteConfig.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Hello Quintessence Atelier, I just submitted an inquiry for a ${formData.projectType} project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-charcoal text-ivory text-xs uppercase tracking-widest px-6 py-3 hover:bg-bronze transition-colors rounded-full"
              >
                Instant WhatsApp Follow-up
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </motion.div>
        ) : (
          <form key="form" onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-beige/60 pb-4 mb-6">
              <h2 className="heading-sm">Project Questionnaire</h2>
              <p className="text-charcoal/60 text-xs mt-1">
                Share a few details so we can understand the scope and intent of your project.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs border border-red-200 rounded-sm">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
                >
                  Full Name <span className="text-bronze">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Radhika Sharma"
                  className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal placeholder:text-charcoal/30 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
                >
                  Email Address <span className="text-bronze">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@domain.com"
                  className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal placeholder:text-charcoal/30 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
                >
                  Phone / WhatsApp <span className="text-bronze">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal placeholder:text-charcoal/30 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
                >
                  Project Location / City
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. New Delhi, Gurugram, Mumbai"
                  className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal placeholder:text-charcoal/30 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="projectType"
                  className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
                >
                  Project Discipline
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal outline-none cursor-pointer"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="timeline"
                  className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
                >
                  Target Timeline
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal outline-none cursor-pointer"
                >
                  {timelineOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs uppercase tracking-wider text-charcoal/70 font-medium mb-2"
              >
                Project Vision & Scope
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about the property, estimated area (sq. ft.), aesthetic aspirations, or any specific requirements..."
                className="w-full px-4 py-3 bg-ivory/60 border border-beige focus:border-charcoal focus:bg-white text-sm transition-colors text-charcoal placeholder:text-charcoal/30 outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-charcoal text-ivory text-xs uppercase tracking-widest px-8 py-4 hover:bg-bronze transition-colors disabled:opacity-50 cursor-pointer rounded-full"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Submitting Enquiry...
                  </>
                ) : (
                  <>
                    Submit Project Enquiry
                    <span aria-hidden="true">&rarr;</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
}
