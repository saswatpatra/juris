import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oral Advocacy and Courtroom Etiquette | JurisGuide",
  description:
    "Learn how to present legal arguments confidently, structure oral submissions, respond to questions from judges and maintain professional conduct during moot court proceedings.",
};

export default function OralAdvocacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
