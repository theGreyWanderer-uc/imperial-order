import type { Metadata } from "next";
import { LegacySection } from "@/components/site/legacy";

export const metadata: Metadata = { title: "Holonet" };

export default function HolonetPage() {
  return (
    <LegacySection name="Holonet" about="The Imperial Order's message forum." />
  );
}
