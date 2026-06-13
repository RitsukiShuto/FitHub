import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitHub",
  description: "Track your fitness progress with a contribution graph",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
