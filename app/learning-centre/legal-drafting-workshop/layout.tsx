import React from "react";

export const metadata = {
  title: "Legal Drafting Workshop | JurisGuide",
  description:
    "Practise drafting legal notices, contract clauses and legal memoranda through guided exercises and self-review.",
};

export default function LegalDraftingWorkshopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
