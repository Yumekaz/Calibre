import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calibre — Career paths built on proof",
  description: "An evidence-grounded career path engine for ambitious learners.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
