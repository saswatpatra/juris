import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rebuttals and Sur-rebuttals | JurisGuide",
  description:
    "Learn how to prepare effective moot court rebuttals, respond to opposing arguments, identify weaknesses and understand sur-rebuttal procedure.",
};

export default function RebuttalsAndSurRebuttalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
