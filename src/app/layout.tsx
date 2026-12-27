import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { withBase } from "@/lib/paths";
import "./globals.css";

const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rickyffyt.github.io/SkullyClient";

const title = "Malice | Free Fire PC Panel: ESP, Aim, Lobby Skins";
const description =
  "Malice is a Free Fire PC panel with ESP, Aim, Lobby Skins, Dark Overlay, Streamer Mode and Speed. Keys from $3.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: withBase("/favicon.png"),
    apple: withBase("/brand/malice-app-icon.png"),
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: ["/brand/malice-og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff688c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
