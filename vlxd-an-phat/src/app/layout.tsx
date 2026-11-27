import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { StoreProvider, Toast } from "@/components/StoreProvider";
import { PointerFx } from "@/components/PointerFx";

export const metadata: Metadata = {
  metadataBase: site.siteUrl ? new URL(site.siteUrl) : undefined,
  title: { default: `${site.brandName} – ${site.tagline}`, template: `%s | ${site.brandName}` },
  description: site.description,
  openGraph: { type: "website", locale: "vi_VN", siteName: site.brandName, title: site.brandName, description: site.description },
  robots: site.demoMode ? { index: false, follow: false } : { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0A5CC2", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preload" href="/fonts/be-vietnam-pro-vietnamese-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/be-vietnam-pro-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow-card">Bỏ qua tới nội dung</a>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileActionBar />
          <Toast />
          <PointerFx />
        </StoreProvider>
      </body>
    </html>
  );
}
