import "../styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { APP_NAME, APP_DESCRIPTION, SITE_URL } from "@/lib/constants";
import MillenniumBackground from "@/components/MillenniumBackground";
import ThemeToggle from "@/components/ThemeToggle";
import LanguagePicker from "@/components/LanguagePicker";
import LanguageProvider from "@/components/LanguageProvider";
import GitHubLink from "@/components/GitHubLink";
import ThemeProviderWrapper from "@/components/ThemeProviderWrapper"; // Import the client-side ThemeProvider
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${APP_NAME}: Yu-Gi-Oh! Rulings Judge`,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    url: "/",
    title: `${APP_NAME}: Yu-Gi-Oh! Rulings Judge`,
    description: APP_DESCRIPTION,
  },
  twitter: { card: "summary" },
  icons: {
    icon: "/images/millennium-items/ring.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: APP_NAME,
            url: SITE_URL,
            description: APP_DESCRIPTION,
            applicationCategory: "GameApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          })}
        </script>
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 min-h-screen`}>
        <ThemeProviderWrapper>
          <LanguageProvider>
          <MillenniumBackground />
          <div className="fixed top-4 right-4 z-50 flex items-start gap-2">
            <ThemeToggle />
            <GitHubLink />
            <LanguagePicker />
          </div>
          <main className="relative z-10 flex min-h-screen flex-col items-center p-4 sm:p-8">
            <div className="container max-w-4xl mx-auto flex flex-col items-center gap-8 py-8">
              {children}
            </div>
          </main>
          </LanguageProvider>
        </ThemeProviderWrapper>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
