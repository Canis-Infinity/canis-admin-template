import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { ThemeSwitcher } from "@/components/layout/theme-switcher"
import { InstallApp } from "@/components/pwa/install-app"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
export const metadata: Metadata = { title: "偏好設定" }
export default function SettingsPage() {
  return (
    <>
      <PageHeading
        title="偏好設定"
        description="調整顯示方式與應用程式體驗，設定會保留在目前的瀏覽器。"
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>外觀主題</CardTitle>
            <CardDescription>
              選擇淺色、深色，或跟隨裝置的系統設定。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ThemeSwitcher />
            <p className="text-xs text-muted-foreground">
              非輸入狀態下，可按 D 快速切換明暗主題。
            </p>
          </CardContent>
        </Card>
        <InstallApp />
        <Card>
          <CardHeader>
            <CardTitle>關於此工作空間</CardTitle>
            <CardDescription>Admin Studio 是通用後臺範本。</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">
              字典資料目前保存在本機瀏覽器，尚未同步至伺服器。帳號頁面僅展示操作流程。
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
