import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moot Court Ethics and Professional Conduct | JurisGuide",
  description:
    "Understand ethical responsibilities in moot court, including legal research integrity, accurate citations, professional courtroom behaviour, confidentiality and fair advocacy.",
};

export default function MootCourtEthicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
