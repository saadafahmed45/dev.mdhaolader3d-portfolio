import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/animations/CustomCursor";

export const metadata = {
  title: "Full-Stack Web & Shopify Developer | Creative Portfolio",
  description:
    "Portfolio of a Full-Stack Web Developer and Shopify Theme Developer crafting high-performance web applications, immersive digital experiences, and modern Shopify storefronts.",
  keywords: [
    "Full-Stack Developer",
    "Shopify Developer",
    "Shopify Theme Development",
    "Next.js Developer",
    "React Three Fiber",
    "GSAP Animations",
    "Creative Frontend Developer",
    "Tailwind CSS",
  ],
  authors: [{ name: "Creative Developer" }],
  openGraph: {
    title: "Full-Stack & Shopify Developer Portfolio",
    description:
      "Crafting high-performance web applications, immersive digital experiences, and modern Shopify storefronts.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack & Shopify Developer Portfolio",
    description:
      "Crafting high-performance web applications, immersive digital experiences, and modern Shopify storefronts.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-primary selection:bg-accent selection:text-background min-h-screen flex flex-col font-sans">
        <CustomCursor />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
