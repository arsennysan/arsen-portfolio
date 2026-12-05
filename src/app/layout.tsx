import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arsen — Computational Biology & Software",
  description:
    "Selected works by Arsen (arsennysan): bioinformatics platforms, pan-cancer machine learning, neural simulations, and web software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050506] text-[#F5F5F7] antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
