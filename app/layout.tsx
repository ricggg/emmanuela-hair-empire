import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Emmanuela Hair Empire | Premium Hair Accessories in Nnewi, Nigeria",
  description:
    "Discover luxury hair accessories, extensions, wigs, and professional hair services at Emmanuela Hair Empire. Located in Nnewi, Anambra State, Nigeria. Quality you can trust.",
  keywords:
    "hair accessories, wigs, hair extensions, braids, Nnewi, Anambra, Nigeria, hair empire, luxury hair",
  openGraph: {
    title: "Emmanuela Hair Empire | Premium Hair Accessories",
    description:
      "Luxury hair accessories, extensions, wigs, and professional hair services in Nnewi, Anambra State.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-primary text-white">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}