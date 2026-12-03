import { ProfileForm } from "@/features/profile"
import { DemoDataSettings } from "@/features/demo-settings"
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
        <ProfileForm />
        <DemoDataSettings />
        <Card>
          <CardHeader>
            <CardTitle>關於此工作空間</CardTitle>
            <CardDescription>Admin Studio 是通用後臺範本。</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">
              業務示範資料保存在目前瀏覽器，可匯出備份或重設。帳號頁面保留驗證示範，不建立真實登入狀態。
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
