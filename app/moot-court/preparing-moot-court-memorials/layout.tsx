
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preparing Moot Court Memorials | JurisGuide",
  description:
    "Learn how to prepare moot court memorials, organise their components, develop written arguments and present legal authorities effectively.",
};

export default function PreparingMootCourtMemorialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
