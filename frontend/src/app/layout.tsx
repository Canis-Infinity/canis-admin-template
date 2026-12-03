import type { Metadata, Viewport } from "next"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/components/theme-provider"
import { ServiceWorker } from "@/components/pwa/service-worker"
import { site } from "@/config/site"
import NextTopLoader from "nextjs-toploader"
import "./globals.css"

export const metadata: Metadata = {
  applicationName: site.name,
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: site.name, statusBarStyle: "default" },
  formatDetection: { telephone: false },
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    locale: "zh_TW",
    siteName: site.name,
  },
  twitter: { card: "summary", title: site.name, description: site.description },
}
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
}
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <TooltipProvider>
            <NextTopLoader color="#2563eb" showSpinner={false} />
            {children}
            <Toaster />
            <ServiceWorker />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
