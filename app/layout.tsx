import type { Metadata } from "next";
import { Rajdhani, Inter, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CLIFF — Critical Landslide Instability Forecast Framework",
  description:
    "CLIFF is a low-cost, AI-powered landslide early warning system engineered for the high-risk failure corridors of Mt. Arayat, Pampanga. Protecting communities where minutes matter most.",
  keywords: [
    "CLIFF",
    "landslide early warning system",
    "geohazard monitoring",
    "Mt. Arayat",
    "LoRa sensor network",
    "disaster risk reduction",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased bg-base-950 text-neutral-200">
        {children}
      </body>
    </html>
  );
}
