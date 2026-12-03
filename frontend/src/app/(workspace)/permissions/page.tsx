import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { PermissionsDemo } from "@/features/permissions/permissions-demo"
export const metadata: Metadata = { title: "權限設定" }
export default function PermissionsPage() {
  return (
    <>
      <PageHeading
        title="權限設定"
        description="以角色與操作矩陣呈現權限配置。"
      />
      <PermissionsDemo />
    </>
  )
}
