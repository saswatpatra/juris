
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Introduction to Moot Court | JurisGuide",
  description:
    "Understand moot court competitions, their purpose, structure, participants, stages and the practical skills developed through mooting.",
};

export default function IntroductionToMootCourtLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
