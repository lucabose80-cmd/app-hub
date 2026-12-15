import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { resolveSiteOrigin } from "@/lib/site-url";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteOrigin = resolveSiteOrigin();

export const metadata: Metadata = {
  title: "App-Hub — Android APK Downloads",
  description:
    "Zentrale Download-Seite für meine Android-Apps AniPulse und Aufgabenliste – direkte, fest signierte APKs direkt aus GitHub Releases.",
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  applicationName: "App-Hub",
  openGraph: {
    title: "App-Hub — Android APK Downloads",
    description:
      "Aktuelle, fest signierte Android-APKs für AniPulse und Aufgabenliste direkt herunterladen.",
    type: "website",
    locale: "de_DE",
  },
};

export const viewport: Viewport = {
  themeColor: "#090a0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#090a0d] text-zinc-100 selection:bg-emerald-500/30 selection:text-zinc-50">
        {children}
      </body>
    </html>
  );
}
