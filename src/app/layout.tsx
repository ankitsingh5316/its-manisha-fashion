import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WishlistDrawer } from "@/components/cart/WishlistDrawer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { QuickView } from "@/components/product/QuickView";
import { brand } from "@/config/brand";
import { StoreProvider } from "@/context/StoreProvider";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} · Women's Fashion Boutique`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  openGraph: {
    title: brand.name,
    description: brand.tagline,
    url: brand.siteUrl,
    siteName: brand.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: brand.banner, alt: `${brand.studioName} banner, ${brand.owner}, ${brand.addressLines.join(", ")}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description: brand.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1ea",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: brand.studioName,
  alternateName: brand.name,
  description: brand.description,
  url: brand.siteUrl,
  image: brand.banner,
  telephone: brand.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: brand.addressLines[0],
    addressLocality: "Gorakhpur",
    addressCountry: "IN",
  },
  sameAs: [brand.instagramUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-cream text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <StoreProvider>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <div className="sticky top-0 z-40 bg-cream/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
            <AnnouncementBar />
            <Header />
          </div>
          <main id="content" className="min-w-0 flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
          <SearchOverlay />
          <QuickView />
          <MobileNav />
          <WhatsAppButton />
        </StoreProvider>
      </body>
    </html>
  );
}
