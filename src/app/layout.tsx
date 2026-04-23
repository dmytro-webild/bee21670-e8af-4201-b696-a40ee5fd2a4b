import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Apache Roof Tiles | Premium Roofing Manufacturer & Supplier',
  description: 'Apache Roof Tiles (PTY) LTD provides premium locally manufactured roofing materials for contractors and home builders. Fast service and high-quality results.',
  keywords: ["roof tiles, roofing supplies, construction materials, Apache Roof Tiles, Gaborone roofing"],
  openGraph: {
    "title": "Apache Roof Tiles | Premium Roofing Manufacturer & Supplier",
    "description": "Premium locally manufactured roof tiles. Trusted quality for construction projects.",
    "siteName": "Apache Roof Tiles"
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
