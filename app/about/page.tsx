import type { Metadata } from "next";
import { AboutClientContent } from "@/components/about/AboutClientContent";

export const metadata: Metadata = {
  title: "About Us — Quintessence Atelier",
  description:
    "Quintessence Atelier started with a simple belief: good design is about how a room looks, how it works and how well it is built. We do interiors and 3D visualisation for individual clients and design firms.",
};

export default function AboutPage() {
  return <AboutClientContent />;
}
