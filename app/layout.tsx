import type { Metadata } from "next";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";

export const metadata: Metadata = {
  title: "JurisGuide | Legal Writing & Research",
  description:
    "A practical learning and research space for legal writing, legal research, citation and professional drafting.",
  applicationName: "JurisGuide",
  keywords: [
    "Legal Writing",
    "Legal Research",
    "Legal Citation",
    "Legal Drafting",
    "Law Students",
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
