import type { Metadata } from "next";
import { AboutClientContent } from "@/components/about/AboutClientContent";

export const metadata: Metadata = {
  title: "About Us — Quintessence Atelier",
  description:
    "We believe in a simple idea – that good design is about the room: how it looks, how it functions and how it is built. We provide interior design and 3D visualization for end user clients and design companies.",
};

export default function AboutPage() {
  return <AboutClientContent />;
}
