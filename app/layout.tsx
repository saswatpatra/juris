import type { Metadata } from "next";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";

export const metadata: Metadata = {
  title: "JurisGuide | Academic Legal Writing & Research",
  description:
    "A practical reference platform for academic legal writing, legal research, citation and referencing, and moot court resources.",
  applicationName: "JurisGuide",
  keywords: [
    "Academic Legal Writing",
    "Legal Research",
    "Citation and Referencing",
    "Moot Court",
    "Law Students",
    "Legal Education",
    "India",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
