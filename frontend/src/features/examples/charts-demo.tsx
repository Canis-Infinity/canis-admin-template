"use client"
import { ChartPieSimple } from "./charts/chart-pie-simple"
import { ChartPieDonutText } from "./charts/chart-pie-donut-text"
import { ChartRadarDefault } from "./charts/chart-radar-default"
import { ChartRadialSimple } from "./charts/chart-radial-simple"
import { ChartLineMultiple } from "./charts/chart-line-multiple"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"
const data = [
  { month: "一月", completed: 186, pending: 80 },
  { month: "二月", completed: 305, pending: 120 },
  { month: "三月", completed: 237, pending: 90 },
  { month: "四月", completed: 273, pending: 110 },
  { month: "五月", completed: 309, pending: 75 },
  { month: "六月", completed: 354, pending: 95 },
]
const config = {
  completed: { label: "已完成", color: "var(--chart-1)" },
  pending: { label: "待處理", color: "var(--chart-2)" },
} satisfies ChartConfig
export function ChartsDemo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>作業趨勢</CardTitle>
          <CardDescription>一月至六月的已完成作業 · 示範資料</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={config}
            className="h-64 w-full"
            aria-label="已完成作業：一月 186、二月 305、三月 237、四月 273、五月 309、六月 354"
          >
            <AreaChart
              accessibilityLayer
              data={data}
              margin={{ left: 12, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="completed"
                fill="var(--color-completed)"
                fillOpacity={0.12}
                stroke="var(--color-completed)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>作業分布</CardTitle>
          <CardDescription>每月已完成與待處理件數 · 示範資料</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={config}
            className="h-64 w-full"
            aria-label="每月已完成與待處理作業比較"
          >
            <BarChart accessibilityLayer data={data}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="completed"
                fill="var(--color-completed)"
                radius={4}
              />
              <Bar dataKey="pending" fill="var(--color-pending)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      {!compact && (
        <>
          <ChartPieSimple />
          <ChartPieDonutText />
          <ChartRadarDefault />
          <ChartRadialSimple />
          <ChartLineMultiple />
        </>
      )}
      {!compact && (
        <p className="text-sm text-muted-foreground xl:col-span-2">
          移動游標或使用鍵盤方向鍵查看數據。圖表使用獨立圖表色票，與操作按鈕的主題色分開管理。
        </p>
      )}
    </div>
  )
}
