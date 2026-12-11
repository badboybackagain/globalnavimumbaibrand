import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const futuraMedium = localFont({
  src: "../public/assets/fonts/futura.ttf",
  variable: "--font-futura-medium",
  display: "swap",
});

const futuraRegular = localFont({
  src: "../public/assets/fonts/futura-55-regular.ttf",
  variable: "--font-futura-regular",
  display: "swap",
});

const futuraBold = localFont({
  src: "../public/assets/fonts/futura-75-bold.ttf",
  variable: "--font-futura-bold",
  display: "swap",
  preload: false,
});

const futuraBook = localFont({
  src: "../public/assets/fonts/futura.ttf",
  variable: "--font-futura-book",
  display: "swap",
  preload: false,
});

const aokBuenosAires = localFont({
  src: "../public/assets/fonts/AOKBuenosAiresSemiBold.ttf",
  variable: "--font-aok",
  display: "swap",
});

const gothamMedium = localFont({
  src: "../public/assets/fonts/Gotham-Medium_0.otf",
  variable: "--font-gotham",
  display: "swap",
});

const montserratExtraBold = localFont({
  src: "../public/assets/fonts/Montserrat-ExtraBold.ttf",
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});

const clientArial = localFont({
  src: "../public/assets/fonts/arial.ttf",
  variable: "--font-client-arial",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Global Navi Mumbai | 2027's Biggest Pre-Market Opportunity",
  description:
    "Introducing Global Navi Mumbai — The emerging growth corridor of Navi Mumbai. By Today (Bhadresh & Bhavesh Group) and Prachar Developers. MahaRERA Registration No: PM1270002601669.",
  keywords: [
    "Global Navi Mumbai",
    "Today Bhadresh & Bhavesh Group",
    "Prachar Developers",
    "Navi Mumbai growth corridor",
    "Kharghar",
    "MahaRERA PM1270002601669",
  ],
  openGraph: {
    title: "Global Navi Mumbai | The Emerging Growth Corridor of Navi Mumbai",
    description:
      "2027's Biggest Pre-Market Opportunity. A 30-acre future city vision in Global Navi Mumbai. MahaRERA Registration No: PM1270002601669.",
    type: "website",
    images: [
      {
        url: "/assets/images/hero-illustration.webp",
        width: 1672,
        height: 941,
        alt: "Global Navi Mumbai infrastructure illustration",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    futuraMedium.variable,
    futuraRegular.variable,
    futuraBold.variable,
    futuraBook.variable,
    aokBuenosAires.variable,
    gothamMedium.variable,
    montserratExtraBold.variable,
    clientArial.variable,
  ].join(" ");

  return (
    <html lang="en" className={`${fontVariables} bg-white text-[#414143]`}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WC3D8QN9"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag() {dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
        <link
          rel="preload"
          as="image"
          href="/assets/images/hero-illustration.webp"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/logos/global-wordmark.webp"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/images/hero-plane.webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen bg-white text-[#414143] antialiased overflow-x-hidden selection:bg-[#f6851f]/20 selection:text-[#231f20]">
        {children}
      </body>
    </html>
  );
}
