import React from "react";

export const metadata = {
  title: "Legal Knowledge Assessments | JurisGuide",
  description:
    "Test your knowledge of academic legal writing, citation, legal research, professional drafting and moot court through interactive assessments.",
};

export default function LegalKnowledgeAssessmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
