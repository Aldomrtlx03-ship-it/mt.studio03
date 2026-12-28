import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";
import { Toaster } from "@/components/ui";
import { SyncGate } from "@/components/SyncGate";

export const metadata: Metadata = {
  title: {
    default: "Cotizador",
    template: "%s · Cotizador",
  },
  description:
    "Cotizaciones rápidas y catálogo de productos desde tu iPhone. Crea, comparte y da seguimiento a tus cotizaciones.",
  applicationName: "Cotizador",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Cotizador",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#f2f2f7",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-ios-bg text-slate-900 antialiased">
        <div className="relative mx-auto min-h-dvh w-full max-w-lg">
          <SyncGate>{children}</SyncGate>
          <BottomNav />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
