"use client"
import { Button } from "@/components/ui/button"
import { StatusPage } from "@/components/shared/status-page"
export default function WorkspaceError({
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  return (
    <StatusPage code="500" action={<Button onClick={retry}>重新嘗試</Button>} />
  )
}
