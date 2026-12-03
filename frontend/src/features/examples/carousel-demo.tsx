"use client"
// https://ui.shadcn.com/docs/components/base/carousel
import Image from "next/image"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = [
  {
    image: "forest",
    title: "森林步道",
    description: "沿著湖岸，探索綠意與光影。",
    alt: "湖泊與綠色森林景色",
  },
  {
    image: "mountains",
    title: "山間風景",
    description: "放慢步調，欣賞遠方的山巒。",
    alt: "山巒與自然風景",
  },
  {
    image: "coast",
    title: "海岸時光",
    description: "從不同視角，記錄旅途的片刻。",
    alt: "海岸與開闊的水面景色",
  },
]
function Controls() {
  return (
    <div className="mt-4 flex justify-end gap-2">
      <CarouselPrevious
        aria-label="上一張"
        className="static m-0 translate-none"
      />
      <CarouselNext aria-label="下一張" className="static m-0 translate-none" />
    </div>
  )
}
export function CarouselDemo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>圖片輪播</CardTitle>
          <CardDescription>
            使用箭頭切換、左右拖曳，或在輪播內使用鍵盤方向鍵。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Carousel aria-label="風景圖片輪播" opts={{ loop: true }}>
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.image}>
                  <figure className="overflow-hidden rounded-lg border">
                    <Image
                      src={`/demo-media/${slide.image}.jpg`}
                      alt={slide.alt}
                      width={1200}
                      height={600}
                      className="aspect-[2/1] w-full object-cover"
                      sizes="(max-width: 768px) 100vw, 75vw"
                    />
                    <figcaption className="space-y-1 p-4">
                      <h3 className="font-medium">{slide.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {slide.description}
                      </p>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <Controls />
          </Carousel>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>多張卡片輪播</CardTitle>
          <CardDescription>
            手機一次顯示一張，較寬畫面同時顯示兩張。首尾箭頭自動停用。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Carousel aria-label="風景卡片輪播" opts={{ align: "start" }}>
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.image} className="md:basis-1/2">
                  <Card className="overflow-hidden pt-0">
                    <Image
                      src={`/demo-media/${slide.image}.jpg`}
                      alt={slide.alt}
                      width={1200}
                      height={600}
                      className="aspect-[2/1] w-full object-cover"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    <CardHeader>
                      <CardTitle>{slide.title}</CardTitle>
                      <CardDescription>{slide.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <Controls />
          </Carousel>
          <p className="mt-3 text-xs text-muted-foreground">
            圖片來源：Lorem Picsum。示範素材隨專案提供。
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
