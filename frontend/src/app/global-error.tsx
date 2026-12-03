"use client"
import "./globals.css"
import { Button } from "@/components/ui/button"
import { StatusPage } from "@/components/shared/status-page"
export default function GlobalError({
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  return (
    <html lang="zh-Hant">
      <head>
        <title>系統錯誤 · Admin Studio</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body>
        <main className="p-6">
          <StatusPage
            code="500"
            action={<Button onClick={retry}>重新嘗試</Button>}
          />
        </main>
      </body>
    </html>
  )
}
