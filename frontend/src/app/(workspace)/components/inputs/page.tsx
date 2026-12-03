import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { InputsDemo } from "@/features/examples/inputs-demo"
export const metadata: Metadata = { title: "輸入與上傳" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="輸入與上傳"
        description="搜尋選項、標籤、滑桿、驗證碼與檔案預覽。"
      />
      <InputsDemo />
    </>
  )
}
