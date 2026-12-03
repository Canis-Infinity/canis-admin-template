import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { FeedbackDemo } from "@/features/examples/feedback-demo"
export const metadata: Metadata = { title: "提示與互動" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="提示與互動"
        description="對話框、側邊面板、通知與官方分頁範例。"
      />
      <FeedbackDemo />
    </>
  )
}
