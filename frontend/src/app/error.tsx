"use client"
import { Button } from "@/components/ui/button"
import { StatusPage } from "@/components/shared/status-page"
export default function RootError({
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  return (
    <main className="p-6">
      <StatusPage
        code="500"
        action={<Button onClick={retry}>重新嘗試</Button>}
      />
    </main>
  )
}
