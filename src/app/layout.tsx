import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { WebSiteJsonLd } from "@/components/WebSiteJsonLd";
import { siteName } from "@/lib/placeholder-content";
import { buildPageMetadata } from "@/lib/seo";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: `${siteName} | Sydney decking, pergolas & outdoor living`,
    description:
      "Sydney decking, pergolas, and outdoor entertaining by Valour Construction. Book a site measure and get a clear quote before work starts.",
  }),
  icons: {
    icon: "/brand/mark.png",
    apple: "/brand/lockup-cropped.png",
  },
  category: "construction",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
