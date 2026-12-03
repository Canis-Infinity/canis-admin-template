import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { GalleryDemo } from "@/features/examples/gallery-demo"
export const metadata: Metadata = { title: "元件總覽" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="元件總覽"
        description="常用元件的情境組合，支援深色模式與響應式布局。"
      />
      <GalleryDemo />
    </>
  )
}
