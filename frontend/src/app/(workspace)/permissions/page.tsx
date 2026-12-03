import type { Metadata } from "next"
import { PermissionsDemo } from "@/features/permissions/permissions-demo"
export const metadata: Metadata = { title: "權限設定" }
export default function PermissionsPage() {
  return (
    <>
      <PermissionsDemo />
    </>
  )
}
