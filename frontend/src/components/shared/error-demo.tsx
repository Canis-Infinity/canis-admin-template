"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
export function ErrorDemo() {
  const [failed, setFailed] = useState(false)
  if (failed) throw new Error("Requested error boundary demonstration")
  return (
    <Button variant="outline" onClick={() => setFailed(true)}>
      測試錯誤復原
    </Button>
  )
}
