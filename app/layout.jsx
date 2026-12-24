import { preload } from "react-dom";
import "../styles/site.css";
import CookieConsent from "../components/CookieConsent";
import { site } from "../lib/site";
export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Demir Catering: ekibiniz iyi yesin. Personel yemeği, mevlüt ve davet yemekleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/assets/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/assets/favicon.png", sizes: "96x96", type: "image/png" },
      { url: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/assets/apple-touch-icon.png",
  },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0d0e",
  viewportFit: "cover",
};
// Açılış ekranında görünen yazı tipleri; geç gelirse metin yer değiştirir.
const fonts = [
  "anton-latin-400",
  "anton-tr-400",
  "barlow-latin-400",
  "barlow-condensed-latin-700",
];

export default function RootLayout({ children }) {
  for (const font of fonts)
    preload(`/assets/fonts/${font}.woff2`, {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
  return (
    <html lang="tr">
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
