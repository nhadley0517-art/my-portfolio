import type { Metadata } from "next";
import { Poppins, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noahhadley.com"),
  title: "Noah Hadley",
  description:
    "Product designer in Reno, NV, designing for H&R Block. Outside of work I build what I design, like No. 2, a gut-health app on the App Store.",
  openGraph: {
    type: "website",
    url: "https://www.noahhadley.com",
    siteName: "Noah Hadley",
    title: "Noah Hadley, product designer",
    description: "Product designer in Reno, NV, designing for H&R Block. Outside of work I build what I design, like No. 2, a gut-health app on the App Store.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noah Hadley, product designer",
    description: "Product designer in Reno, NV, designing for H&R Block. Outside of work I build what I design, like No. 2, a gut-health app on the App Store.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}>
          {children}
        </body>
    </html>
  );
}
