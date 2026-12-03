import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { FormsDemo } from "@/features/examples/forms-demo"
export const metadata: Metadata = { title: "表單與元件" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="表單與元件"
        description="可直接沿用的表單、對話框、標籤與提示範例。"
      />
      <FormsDemo />
    </>
  )
}
