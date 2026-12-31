
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Identifying Issues and Framing Arguments | JurisGuide",
  description:
    "Learn how to identify legal issues, frame precise questions and develop structured arguments for moot court competitions.",
};

export default function IdentifyingIssuesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
