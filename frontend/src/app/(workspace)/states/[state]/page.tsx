import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { notFound } from "next/navigation"
import { PageSkeleton } from "@/components/shared/page-skeleton"
import { StatusPage } from "@/components/shared/status-page"
import { stateLabels } from "@/config/navigation"
type Props = { params: Promise<{ state: string }> }
export function generateStaticParams() {
  return Object.keys(stateLabels).map((state) => ({ state }))
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params
  return { title: `${stateLabels[state] ?? "未知狀態"}預覽` }
}
export default async function StatePage({ params }: Props) {
  const { state } = await params
  if (!["loading", "404", "500", "503"].includes(state)) notFound()
  return (
    <>
      <div className="mb-6 flex items-center justify-between text-sm">
        <Button
          variant="outline"
          nativeButton={false}
          role="link"
          render={<Link href="/states" />}
        >
          <ArrowLeft /> 返回頁面狀態
        </Button>
        <Badge variant="secondary">畫面預覽</Badge>
      </div>
      {state === "loading" ? (
        <PageSkeleton />
      ) : (
        <StatusPage code={state as "404" | "500" | "503"} />
      )}
    </>
  )
}
