import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { ChartsDemo } from "@/features/examples/charts-demo"
export const metadata: Metadata = { title: "圖表" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="圖表"
        description="展示趨勢與分類數據，支援深色模式與互動提示。"
      />
      <ChartsDemo />
    </>
  )
}
