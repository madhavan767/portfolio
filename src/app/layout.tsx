import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { BRAND_IDENTITY, SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalUrlPlaceholder),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${BRAND_IDENTITY.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: "VENKAT NALLA | Work Wizards Innovations PVT LTD",
  keywords: [
    "Venkat",
    "Nalla",
    "Venkat Nalla",
    "Nalla Venkat",
    "Founder of WWI",
    "CEO of WWI",
    "Director of WWI",
    "Founder of Work Wizards Innovations",
    "CEO of Work Wizards Innovations",
    "Director of Work Wizards Innovations",
    "Work Wizards Innovations",
    "Work Wizards Innovations Pvt. Ltd.",
    "WWI",
    "Founder & CEO",
    "Technology Entrepreneur",
    "Product Builder",
    "EdTech",
    "DeepTech",
    "Artificial Intelligence",
    "AI Security",
    "SupplyChain Intelligence",
    "KNORA",
    "SafeGuard",
    "AquaGuard",
    "WIZORIA",
    "India",
  ],
  authors: [
    {
      name: BRAND_IDENTITY.name,
      url: "https://www.linkedin.com/in/nallavenkat/",
    },
  ],
  creator: BRAND_IDENTITY.name,
  publisher: BRAND_IDENTITY.company,
  category: "Technology & Entrepreneurship",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icon.svg"],
  },
  openGraph: {
    type: "profile",
    firstName: "Venkat",
    lastName: "Nalla",
    username: "nallavenkat",
    locale: "en_IN",
    url: SITE_CONFIG.canonicalUrlPlaceholder,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: "VENKAT NALLA | Work Wizards Innovations PVT LTD",
    images: [
      {
        url: `${SITE_CONFIG.canonicalUrlPlaceholder}${SITE_CONFIG.ogImage.url}`,
        secureUrl: `${SITE_CONFIG.canonicalUrlPlaceholder}${SITE_CONFIG.ogImage.url}`,
        width: SITE_CONFIG.ogImage.width,
        height: SITE_CONFIG.ogImage.height,
        type: "image/jpeg",
        alt: SITE_CONFIG.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.canonicalUrlPlaceholder}${SITE_CONFIG.ogImage.url}`,
        alt: SITE_CONFIG.ogImage.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.canonicalUrlPlaceholder}/#person`,
      name: "Venkat Nalla",
      alternateName: ["Nalla Venkat", "Venkat", "Nalla", "VN."],
      givenName: "Venkat",
      familyName: "Nalla",
      jobTitle: [
        "Founder & CEO",
        "Director",
        "Founder of WWI",
        "CEO of WWI",
        "Director of WWI",
        "Technology Entrepreneur",
      ],
      description: SITE_CONFIG.description,
      email: "mailto:venkatnalla@wwi.org.in",
      url: SITE_CONFIG.canonicalUrlPlaceholder,
      image: `${SITE_CONFIG.canonicalUrlPlaceholder}${BRAND_IDENTITY.portrait.src}`,
      sameAs: [
        "https://www.linkedin.com/in/nallavenkat/",
        BRAND_IDENTITY.companyWebsite,
        SITE_CONFIG.canonicalUrlPlaceholder,
      ],
      worksFor: {
        "@id": `${BRAND_IDENTITY.companyWebsite}/#organization`,
      },
      nationality: "India",
      knowsAbout: BRAND_IDENTITY.positioningThemes,
    },
    {
      "@type": "Organization",
      "@id": `${BRAND_IDENTITY.companyWebsite}/#organization`,
      name: "Work Wizards Innovations Pvt. Ltd.",
      alternateName: [
        "WWI",
        "Work Wizards Innovations",
        "Work Wizards Innovations PVT LTD",
      ],
      url: BRAND_IDENTITY.companyWebsite,
      founder: {
        "@id": `${SITE_CONFIG.canonicalUrlPlaceholder}/#person`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.canonicalUrlPlaceholder}/#website`,
      name: SITE_CONFIG.title,
      alternateName: [
        "Venkat Nalla",
        "Nalla Venkat",
        "Founder of WWI",
        "CEO of WWI",
      ],
      url: SITE_CONFIG.canonicalUrlPlaceholder,
      description: SITE_CONFIG.description,
      publisher: {
        "@id": `${SITE_CONFIG.canonicalUrlPlaceholder}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[#111111]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
