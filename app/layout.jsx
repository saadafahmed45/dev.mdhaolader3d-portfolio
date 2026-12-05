import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/animations/CustomCursor";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://saad-ahmed-portfolio.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saad Ahmed — Full-Stack Web & Shopify Developer",
    template: "%s | Saad Ahmed",
  },
  description:
    "Saad Ahmed is a full-stack developer and Shopify specialist building high-performance websites, Next.js applications, and conversion-focused ecommerce storefronts.",
  keywords: [
    "Saad Ahmed",
    "Saad Ahmed developer",
    "Full-Stack Developer",
    "Shopify Developer",
    "Next.js Developer",
    "Shopify Theme Developer",
    "React Developer",
    "Ecommerce Developer",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Saad Ahmed" }],
  creator: "Saad Ahmed",
  publisher: "Saad Ahmed",
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Saad Ahmed — Full-Stack Web & Shopify Developer",
    description:
      "High-performance web applications, immersive 3D experiences, and conversion-focused Shopify stores.",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Saad Ahmed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saad Ahmed — Full-Stack Web & Shopify Developer",
    description:
      "High-performance web applications, immersive 3D experiences, and modern Shopify storefronts.",
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Saad Ahmed",
        url: siteUrl,
        jobTitle: "Full-Stack Web and Shopify Developer",
        description:
          "Full-stack developer specializing in Next.js, React, Shopify, ecommerce, and creative 3D web experiences.",
        sameAs: ["https://github.com/saadafahmed45"],
        knowsAbout: [
          "Next.js",
          "React",
          "Shopify",
          "Liquid",
          "Node.js",
          "MongoDB",
          "Three.js",
          "Web Performance",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Saad Ahmed Portfolio",
        description:
          "Portfolio of Saad Ahmed, a full-stack web and Shopify developer.",
        inLanguage: "en",
        author: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#professionalservice`,
        name: "Saad Ahmed — Web & Shopify Development",
        url: siteUrl,
        description:
          "Custom web applications, ecommerce stores, Shopify development, and creative frontend experiences.",
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#09090b" />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-background text-primary selection:bg-accent selection:text-background min-h-screen flex flex-col font-sans">
        <CustomCursor />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
