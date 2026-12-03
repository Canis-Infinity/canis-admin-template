import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { TablesDemo } from "@/features/examples/tables-demo"
export const metadata: Metadata = { title: "資料表" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="資料表"
        description="常用的搜尋、排序、分頁與狀態呈現。"
      />
      <TablesDemo />
    </>
  )
}
