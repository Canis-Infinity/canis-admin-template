import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { CarouselDemo } from "@/features/examples/carousel-demo"
export const metadata: Metadata = { title: "輪播圖" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="輪播圖"
        description="圖片與卡片輪播，支援拖曳及鍵盤操作。"
      />
      <CarouselDemo />
    </>
  )
}
