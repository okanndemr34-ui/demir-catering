import "../styles/site.css";
import "../styles/mobile.css";
import CookieConsent from "../components/CookieConsent";
import { site } from "../lib/site";
export const metadata = {
  metadataBase: new URL(site.url),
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
        alt: "Demir Catering üç gözlü kapta personel yemeği örnek sunumu",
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
    icon: "/assets/favicon.png",
    apple: "/assets/apple-touch-icon.png",
  },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#131313",
  viewportFit: "cover",
};
export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
