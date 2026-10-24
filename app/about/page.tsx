import type { Metadata } from "next";
import { AboutClientContent } from "@/components/about/AboutClientContent";

export const metadata: Metadata = {
  title: "About Us — Quintessence Atelier",
  description:
    "Quintessence Atelier was founded with the belief that great design lies in the balance between aesthetics, functionality and craftsmanship. Led by Founder & Principal Designer Radhika k Rawat.",
};

export default function AboutPage() {
  return <AboutClientContent />;
}
