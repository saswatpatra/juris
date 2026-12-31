import React from "react";

export const metadata = {
  title: "Moot Problem Simulator | JurisGuide",
  description:
    "Practise analysing a moot proposition, identifying legal issues, developing arguments and preparing structured submissions.",
};

export default function MootProblemSimulatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
