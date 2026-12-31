import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moot Court Procedure and Team Preparation | JurisGuide",
  description:
    "Learn how moot court competitions work, understand procedural rules, organise team responsibilities, prepare memorials and practise oral rounds.",
};

export default function MootCourtProcedureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
