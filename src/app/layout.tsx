import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "La Contra Tech, C.A. — Páginas web, sistemas y tecnología para tu negocio",
  description:
    "Desarrollamos páginas web, tiendas online, aplicaciones y sistemas para empresas. Inteligencia artificial, cámaras inteligentes, servidores e instalaciones.",
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }
    : {}),
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  openGraph: {
    title: "La Contra Tech — Creamos tecnología que hace crecer tu negocio",
    description:
      "Páginas web, aplicaciones, sistemas e infraestructura para empresas. Conoce nuestros servicios y cuéntanos tu proyecto.",
    siteName: "La Contra Tech, C.A.",
    locale: "es_VE",
    type: "website",
    ...(siteUrl
      ? {
          url: siteUrl,
          images: [
            {
              url: `${siteUrl}/social-image`,
              width: 1200,
              height: 630,
              alt: "La Contra Tech — Software, inteligencia artificial e infraestructura",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "La Contra Tech — Creamos tecnología que hace crecer tu negocio",
    description:
      "Páginas web, aplicaciones, sistemas e infraestructura para empresas. Conoce nuestros servicios y cuéntanos tu proyecto.",
    ...(siteUrl ? { images: [`${siteUrl}/social-image`] } : {}),
  },
  icons: { icon: "/assets/favicon.svg" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b141b",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <noscript>
          <style>{`
            @media (max-width: 900px) {
              .site-header { position: relative; background: var(--bg); }
              .nav-wrap { height: auto; padding-block: 18px; flex-wrap: wrap; gap: 18px; }
              .mobile-toggle { display: none; }
              .nav-links { position: static; display: flex; flex-direction: row; flex-wrap: wrap; max-height: none; padding: 0; gap: 12px; background: none; box-shadow: none; }
              .nav-links > a { min-height: 44px; padding: 12px 6px; }
            }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
