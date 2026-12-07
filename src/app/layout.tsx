import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "arsen.bio — Computational Biology & Software",
  description:
    "Interactive terminal portfolio of Arsen (arsennysan): bioinformatics, TCGA pan-cancer ML, genomic platforms, and AI systems.",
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
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black text-[#E8E8E8] antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
