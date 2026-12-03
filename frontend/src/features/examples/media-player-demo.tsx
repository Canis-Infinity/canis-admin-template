"use client"
// https://diceui.com/docs/components/base/media-player
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import {
  MediaPlayer,
  MediaPlayerAudio,
  MediaPlayerVideo,
  MediaPlayerControls,
  MediaPlayerControlsOverlay,
  MediaPlayerPlay,
  MediaPlayerSeek,
  MediaPlayerTime,
  MediaPlayerVolume,
  MediaPlayerFullscreen,
  MediaPlayerPlaybackSpeed,
  MediaPlayerLoading,
  MediaPlayerError,
} from "@/components/ui/media-player"

export function MediaPlayerDemo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>影片播放器</CardTitle>
          <CardDescription>
            播放、暫停、拖曳進度、音量、倍速與全螢幕。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MediaPlayer
            label="花園影片播放器"
            className="aspect-video max-h-[560px]"
            autoHide={false}
          >
            <MediaPlayerVideo
              src="/demo-media/flower.mp4"
              preload="metadata"
              playsInline
              className="size-full"
            />
            <MediaPlayerLoading />
            <MediaPlayerError
              label="影片無法播放"
              description="請確認素材可用，再重試播放。"
            />
            <MediaPlayerControls className="flex-col items-stretch">
              <MediaPlayerControlsOverlay />
              <MediaPlayerSeek aria-label="影片播放進度" />
              <div className="flex items-center gap-1">
                <MediaPlayerPlay />
                <MediaPlayerTime />
                <div className="flex-1" />
                <MediaPlayerVolume className="hidden sm:flex" />
                <MediaPlayerPlaybackSpeed />
                <MediaPlayerFullscreen />
              </div>
            </MediaPlayerControls>
          </MediaPlayer>
          <p className="mt-3 text-xs text-muted-foreground">
            花園短片 · MDN 提供的 CC0
            示範素材。播放器取得焦點後，可用空白鍵播放或暫停。
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>音訊播放器</CardTitle>
          <CardDescription>
            8 秒合成音階，可用於測試音量與播放控制。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MediaPlayer
            label="音階播放器"
            autoHide={false}
            className="h-auto border p-3"
          >
            <MediaPlayerAudio src="/demo-media/tones.wav" preload="metadata" />
            <MediaPlayerError
              label="音訊無法播放"
              description="請確認素材可用，再重試播放。"
            />
            <MediaPlayerControls className="relative flex-col items-stretch p-0">
              <MediaPlayerSeek aria-label="音訊播放進度" />
              <div className="flex items-center gap-1">
                <MediaPlayerPlay />
                <MediaPlayerTime />
                <div className="flex-1" />
                <MediaPlayerVolume className="hidden sm:flex" />
                <MediaPlayerPlaybackSpeed />
              </div>
            </MediaPlayerControls>
          </MediaPlayer>
        </CardContent>
      </Card>
    </div>
  )
}
