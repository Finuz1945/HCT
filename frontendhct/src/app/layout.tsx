import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { BrandingProvider, Branding } from "./context/BrandingContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "HCT Frontend",
  description: "Frontend application for HCT system",
};

// Server-side function to fetch branding
async function fetchBranding(): Promise<Branding> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${apiUrl}/api/logo`, {
      cache: "no-store",
    });

    if (response.ok) {
      const data = await response.json();
      return {
        logo: data.logo ?? data.name_logo ?? null,
        siteName: data.site_name ?? data.siteName ?? "",
      };
    }
  } catch (error) {
    console.error("Failed to fetch branding:", error);
  }

  return { logo: null, siteName: "" };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch branding data di server sebelum render
  const branding = await fetchBranding();

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}>
        <BrandingProvider initialBranding={branding}>{children}</BrandingProvider>
      </body>
    </html>
  );
}
