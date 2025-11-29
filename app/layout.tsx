import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartTeammates by Skyline",
  description: "Configurable AI teammate mod with advanced combat behaviors."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
