import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Structuring Written Submissions | JurisGuide",
  description:
    "Learn how to organise a moot court memorial, arrange its components, present legal arguments and create clear, persuasive written submissions.",
};

export default function StructuringWrittenSubmissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
