"use client"
import { DataPagination } from "@/components/shared/data-pagination"
import { useState } from "react"
import { z } from "zod"
import { useDemoData } from "@/hooks/use-demo-data"
import { downloadJson } from "@/lib/download-json"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { ArrowUpDown, Download, MoreHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table"
const initialRows = [
  {
    id: "TASK-001",
    name: "更新網站基本資訊",
    category: "系統設定",
    status: "已完成",
    date: "2026-06-01",
  },
  {
    id: "TASK-002",
    name: "整理通知內容",
    category: "內容管理",
    status: "處理中",
    date: "2026-06-02",
  },
  {
    id: "TASK-003",
    name: "確認匯入資料",
    category: "資料管理",
    status: "待處理",
    date: "2026-06-03",
  },
  {
    id: "TASK-004",
    name: "檢查作業紀錄",
    category: "系統設定",
    status: "已完成",
    date: "2026-06-04",
  },
  {
    id: "TASK-005",
    name: "修正報表欄位",
    category: "資料管理",
    status: "處理中",
    date: "2026-06-05",
  },
  {
    id: "TASK-006",
    name: "更新常見問題",
    category: "內容管理",
    status: "待處理",
    date: "2026-06-06",
  },
  {
    id: "TASK-007",
    name: "檢視服務狀態",
    category: "系統設定",
    status: "已完成",
    date: "2026-06-07",
  },
  {
    id: "TASK-008",
    name: "整理分類項目",
    category: "資料管理",
    status: "待處理",
    date: "2026-06-08",
  },
]
const colors: Record<string, string> = {
  已完成: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
  處理中: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  待處理: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
}
const rowsSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    category: z.string(),
    status: z.enum(["待處理", "處理中", "已完成"]),
    date: z.string(),
  })
)
const seedRows = rowsSchema.parse(initialRows)
export function TablesDemo() {
  const {
    data: rows,
    setData: setRows,
    error,
  } = useDemoData("admin-studio:basic-tasks:v1", rowsSchema, seedRows)
  const [query, setQuery] = useState("")
  const [descending, setDescending] = useState(false)
  const [page, setPage] = useState(0)
  const filtered = rows
    .filter((row) =>
      Object.values(row)
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    )
    .toSorted((a, b) => (descending ? -1 : 1) * a.id.localeCompare(b.id))
  const count = Math.max(1, Math.ceil(filtered.length / 5))
  const current = Math.min(page, count - 1)
  return (
    <Card>
      <CardHeader>
        <CardTitle>作業清單</CardTitle>
        <CardDescription>搜尋、排序與分頁 · 以下均為示範資料</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && <p role="alert">{error}</p>}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="grid w-full gap-2 sm:max-w-sm">
            <Label htmlFor="table-search">搜尋作業</Label>
            <Input
              id="table-search"
              placeholder="搜尋編號、名稱、分類或狀態…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(0)
              }}
            />
          </div>
          <Button
            variant="outline"
            disabled={!filtered.length}
            onClick={() => downloadJson("basic-tasks.json", filtered)}
          >
            <Download />
            匯出目前結果
          </Button>
        </div>
        <Table>
          <TableCaption className="sr-only">作業範例資料</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead aria-sort={descending ? "descending" : "ascending"}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="-ml-2.5"
                  onClick={() => {
                    setDescending(!descending)
                    setPage(0)
                  }}
                >
                  編號
                  <ArrowUpDown />
                </Button>
              </TableHead>
              <TableHead>作業名稱</TableHead>
              <TableHead>分類</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>更新日期</TableHead>
              <TableHead className="w-12 text-right">
                <span className="sr-only">操作</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice(current * 5, current * 5 + 5).map((row) => (
              <TableRow key={row.id}>
                <TableCell className="text-muted-foreground">
                  {row.id}
                </TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  {row.category}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={colors[row.status]}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {row.date}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`${row.id} 操作`}
                          disabled={!!error}
                        />
                      }
                    >
                      <MoreHorizontal />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>變更狀態</DropdownMenuLabel>
                        <DropdownMenuRadioGroup
                          value={row.status}
                          onValueChange={(status) => {
                            if (
                              status === "待處理" ||
                              status === "處理中" ||
                              status === "已完成"
                            )
                              setRows((previous) =>
                                previous.map((item) =>
                                  item.id === row.id
                                    ? { ...item, status }
                                    : item
                                )
                              )
                          }}
                        >
                          {["待處理", "處理中", "已完成"].map((status) => (
                            <DropdownMenuRadioItem key={status} value={status}>
                              {status}
                            </DropdownMenuRadioItem>
                          ))}
                        </DropdownMenuRadioGroup>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {!filtered.length && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-muted-foreground"
                >
                  沒有符合條件的作業。
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex flex-wrap justify-between gap-3">
        <p role="status" className="text-xs text-muted-foreground">
          共 {filtered.length} 筆，第 {current + 1} 頁，共 {count} 頁
        </p>
        <DataPagination
          page={current + 1}
          count={count}
          onChange={(page) => setPage(page - 1)}
        />
      </CardFooter>
    </Card>
  )
}
