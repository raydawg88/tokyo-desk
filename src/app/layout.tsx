import type { Metadata } from "next";
import { Orbitron, IBM_Plex_Sans, IBM_Plex_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tokyodesk.com"),
  title: {
    default: "Tokyo Desk | Japan-Exclusive Products for Design Enthusiasts",
    template: "%s | Tokyo Desk",
  },
  description:
    "Discover curated tech, gadgets, and desk accessories exclusive to Japan. Premium products you can't find anywhere else.",
  keywords: [
    "Japan exclusive products",
    "Japanese gadgets",
    "Tokyo desk accessories",
    "Japan-only tech",
    "Japanese design",
    "import from Japan",
  ],
  authors: [{ name: "Tokyo Desk" }],
  creator: "Tokyo Desk",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tokyodesk.com",
    siteName: "Tokyo Desk",
    title: "Tokyo Desk | Japan-Exclusive Products",
    description: "Curated tech and design products exclusive to Japan",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tokyo Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tokyo Desk | Japan-Exclusive Products",
    description: "Curated tech and design products exclusive to Japan",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} ${notoSansJP.variable}`}
    >
      <body className="font-body min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
