import type { Metadata } from "next"
import { Users } from "lucide-react"
import { PageHeading } from "@/components/shared/page-heading"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@/components/ui/empty"
export const metadata: Metadata = { title: "使用者" }
export default function UsersPage() {
  return (
    <>
      <PageHeading title="使用者" description="集中檢視團隊成員的基本資料。" />
      <Empty className="min-h-96 border bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Users />
          </EmptyMedia>
          <EmptyTitle>團隊資料尚未連接</EmptyTitle>
          <EmptyDescription>
            這裡預留使用者管理入口。接入資料來源後，即可顯示成員資訊；目前不提供帳號管理與權限操作。
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </>
  )
}
