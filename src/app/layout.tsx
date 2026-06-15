import type { Metadata } from "next";
import "@/app/globals.css";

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
    <html lang="ja" className="antialiased">
      <body className="min-h-screen bg-white text-slate-900 selection:bg-green-100">
        {children}
      </body>
    </html>
  );
}
