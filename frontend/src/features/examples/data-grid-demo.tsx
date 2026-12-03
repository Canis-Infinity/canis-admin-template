"use client"
import { z } from "zod"
import { useDemoData } from "@/hooks/use-demo-data"
import { downloadJson } from "@/lib/download-json"
import type { ColumnDef } from "@tanstack/react-table"
import { DataGrid } from "@/components/data-grid/data-grid"
import { DataGridSortMenu } from "@/components/data-grid/data-grid-sort-menu"
import { DataGridViewMenu } from "@/components/data-grid/data-grid-view-menu"
import { useDataGrid } from "@/hooks/use-data-grid"
import type { DataGridFeatures } from "@/lib/data-grid-features"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
type RecordRow = { id: string; name: string; quantity: number; note: string }
const initial: RecordRow[] = Array.from({ length: 300 }, (_, i) => ({
  id: `ITEM-${String(i + 1).padStart(3, "0")}`,
  name: `示範項目 ${i + 1}`,
  quantity: i + 1,
  note: "雙擊儲存格編輯",
}))
const columns: ColumnDef<DataGridFeatures, RecordRow>[] = [
  {
    accessorKey: "id",
    header: "編號",
    enableCellEditing: false,
    size: 150,
    meta: { label: "編號" },
  },
  {
    accessorKey: "name",
    header: "項目名稱",
    size: 220,
    meta: { label: "項目名稱", variant: "text" },
  },
  {
    accessorKey: "quantity",
    header: "數量",
    size: 130,
    meta: { label: "數量", variant: "number" },
  },
  {
    accessorKey: "note",
    header: "備註",
    size: 300,
    meta: { label: "備註", variant: "text" },
  },
]
const gridSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string().max(200),
    quantity: z.number().finite().nonnegative(),
    note: z.string().max(1000),
  })
)
export function DataGridDemo() {
  const { data, setData, error } = useDemoData(
    "admin-studio:grid:v1",
    gridSchema,
    initial
  )
  const grid = useDataGrid({
    data,
    columns,
    getRowId: (row) => row.id,
    onDataChange: (next) => {
      setData(next)
    },
    enableUndoRedo: true,
    enableSearch: true,
  })
  return (
    <Card>
      <CardHeader>
        <CardTitle>可編輯資料網格</CardTitle>
        <CardDescription>
          300
          筆本機示範資料，支援虛擬捲動、排序、搜尋與儲存格編輯。編輯後自動保存於目前瀏覽器。
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => downloadJson("grid.json", data)}
          >
            匯出資料
          </Button>
          <Button variant="outline" onClick={() => grid.table.openSearch()}>
            搜尋儲存格
          </Button>
          <Button
            variant="outline"
            onClick={() => grid.table.undo()}
            disabled={!grid.table.getCanUndo()}
          >
            復原編輯
          </Button>
          <DataGridSortMenu table={grid.table} />
          <DataGridViewMenu table={grid.table} />
        </div>
        <DataGrid {...grid} height={420} aria-label="可編輯示範資料" />
        <p className="text-xs text-muted-foreground">
          雙擊儲存格開始編輯；Enter 確認，Escape
          取消，方向鍵移動。編號欄為唯讀。
        </p>
      </CardContent>
    </Card>
  )
}
