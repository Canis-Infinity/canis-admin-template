import type { Metadata } from "next"
import { PageHeading } from "@/components/shared/page-heading"
import { MediaPlayerDemo } from "@/features/examples/media-player-demo"
export const metadata: Metadata = { title: "Media Player" }
export default function Page() {
  return (
    <>
      <PageHeading
        title="Media Player"
        description="影片與音訊播放，搭配完整控制列。"
      />
      <MediaPlayerDemo />
    </>
  )
}
