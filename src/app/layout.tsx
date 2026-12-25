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
  title: "App-Hub — Android APK Downloads & Web-Apps",
  description:
    "Zentrale Download-Seite für meine Apps AniPulse, Aufgabenliste, Kanji-Trainer, Bunpou-Trainer und Italiano-Trainer – direkte, fest signierte Android-APKs sowie Web-App-Adressen für iOS & Browser.",
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  applicationName: "App-Hub",
  openGraph: {
    title: "App-Hub — Android APK Downloads & Web-Apps",
    description:
      "Direkte, fest signierte Android-APKs und Web-App-Adressen für iOS & Browser.",
    type: "website",
    locale: "de_DE",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef3f7" },
    { media: "(prefers-color-scheme: dark)", color: "#080b11" },
  ],
};

const COLOR_SCHEME_INIT_SCRIPT = `try{var s=localStorage.getItem("color-scheme");if(s==="dark"||s==="light"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth h-full`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-emerald-500/30">
        {children}
      </body>
    </html>
  );
}
