import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import { profile } from "@/data/portfolio";
import "./globals.css";
import "./portfolio.css";

const title = profile.name + " | Software Developer";
const description = "Explore Ganji Manogna’s projects in software development, applied AI and data science.";
const siteUrl = process.env.PORTFOLIO_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website", siteName: profile.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
