import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Understanding Moot Problems and Facts | JurisGuide",
  description:
    "Learn how to read moot propositions, identify parties, classify material facts, build timelines and understand factual disputes before legal research.",
};

export default function UnderstandingMootProblemsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
