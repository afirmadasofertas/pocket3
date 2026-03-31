import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "DJI — Capture o impossível",
  description:
    "DJI: tecnologia de ponta em drones, câmeras e estabilizadores. Capture vídeos e fotos profissionais com o equipamento mais avançado do mundo.",
  keywords: "DJI, drone, câmera, estabilizador, Mavic, Osmo, Mini, quadricóptero",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className="min-h-full flex flex-col antialiased"
        style={{
          background: "#0a0a0a",
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        }}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
