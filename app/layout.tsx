import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quiniela Mundialera 2026 — ¿Quién sabe REALMENTE de fútbol?",
  description:
    "Compite con tus amigos en la Quiniela Mundialera del Mundial 2026. Predice resultados, suma puntos y demuestra quién es el verdadero campeón.",
  keywords: [
    "quiniela mundial 2026",
    "fantasy fútbol",
    "predicciones mundial",
    "competencia entre amigos",
  ],
  openGraph: {
    title: "Quiniela Mundialera 2026",
    description:
      "La competencia social de predicciones del Mundial. Predice. Compite. Gana.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1428",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${bebas.variable}`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
