import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { DeclicProvider } from "@/context/DeclicProvider";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Déclic — TAGE MAGE",
  description:
    "Révise le TAGE MAGE une question à la fois : exercices corrigés, priorités personnalisées et examen blanc chronométré.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F3EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${body.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <DeclicProvider>
          <AppShell>{children}</AppShell>
        </DeclicProvider>
      </body>
    </html>
  );
}
