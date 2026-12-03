"use client"
import { useEffect, useState } from "react"
import { Download, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
type InstallPrompt = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}
export function InstallApp() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)
  const [installed, setInstalled] = useState(false)
  const [message, setMessage] = useState("")
  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)")
    const update = () =>
      setInstalled(
        media.matches ||
          Boolean(
            (navigator as Navigator & { standalone?: boolean }).standalone
          )
      )
    const beforeInstall = (event: Event) => {
      event.preventDefault()
      setPrompt(event as InstallPrompt)
    }
    const afterInstall = () => {
      setInstalled(true)
      setPrompt(null)
    }
    update()
    window.addEventListener("beforeinstallprompt", beforeInstall)
    window.addEventListener("appinstalled", afterInstall)
    media.addEventListener("change", update)
    return () => {
      window.removeEventListener("beforeinstallprompt", beforeInstall)
      window.removeEventListener("appinstalled", afterInstall)
      media.removeEventListener("change", update)
    }
  }, [])
  async function install() {
    if (!prompt) return
    try {
      await prompt.prompt()
      const choice = await prompt.userChoice
      setMessage(
        choice.outcome === "accepted"
          ? "已送出安裝要求。"
          : "已取消安裝，可稍後從瀏覽器選單安裝。"
      )
    } catch {
      setMessage("安裝要求失敗，請從瀏覽器選單重試。")
    } finally {
      setPrompt(null)
    }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>安裝應用程式</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          將工作空間加入桌面，以獨立視窗開啟。離線時會顯示連線提示，不會儲存管理資料供離線使用。
        </p>
        {installed ? (
          <p className="mt-5 flex items-center gap-2 text-sm text-emerald-600">
            <CheckCircle2 className="size-4" />
            目前以應用程式模式執行
          </p>
        ) : prompt ? (
          <Button onClick={install} className="mt-5">
            <Download className="size-4" />
            安裝 Admin Studio
          </Button>
        ) : (
          <p className="mt-5 rounded-lg bg-muted p-3 text-xs leading-6 text-muted-foreground">
            若瀏覽器支援，可從選單選擇「安裝應用程式」；iPhone、iPad 請在 Safari
            分享選單選擇「加入主畫面」。安裝功能需使用 HTTPS 或 localhost。
          </p>
        )}
        <p role="status" className="mt-3 text-xs text-muted-foreground">
          {message}
        </p>
      </CardContent>
    </Card>
  )
}
