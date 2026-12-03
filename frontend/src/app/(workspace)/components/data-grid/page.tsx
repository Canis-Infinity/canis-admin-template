import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { DataGridDemo } from "@/features/examples/data-grid-demo"
export const metadata: Metadata = { title: "Data Grid" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="Data Grid"
        description="可編輯儲存格與大量資料虛擬捲動。"
      />
      <DataGridDemo />
    </>
  )
}
