import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Answering Questions from the Bench | JurisGuide",
  description:
    "Learn how to listen, analyse and respond effectively to judicial questions during moot court proceedings, including difficult questions and challenges to legal arguments.",
};

export default function AnsweringQuestionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
