import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaCore",
  description: "Building Modern Digital Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}