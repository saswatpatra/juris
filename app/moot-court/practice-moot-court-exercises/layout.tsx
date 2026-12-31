import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice Moot Court Exercises | JurisGuide",
  description:
    "Practise moot court skills through hypothetical legal problems, issue identification, argument development, memorial preparation, oral advocacy and simulated hearings.",
};

export default function PracticeMootExercisesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
