import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { UsersDemo } from "@/features/users/users-demo"
export const metadata: Metadata = { title: "使用者" }
export default function UsersPage() {
  return (
    <>
      <PageHeading title="使用者" description="集中檢視團隊成員的基本資料。" />
      <UsersDemo />
    </>
  )
}
