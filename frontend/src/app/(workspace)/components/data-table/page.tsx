import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { DataTableDemo } from "@/features/examples/data-table-demo"
export const metadata: Metadata = { title: "Data Table" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="Data Table"
        description="可篩選、排序、勾選與分頁的進階資料表。"
      />
      <DataTableDemo />
    </>
  )
}
