
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Research for Moot Court | JurisGuide",
  description:
    "Learn how to research legal issues, locate authoritative sources, analyse legislation and judgments, and apply legal authorities in moot court submissions.",
};

export default function LegalResearchForMootCourtLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
