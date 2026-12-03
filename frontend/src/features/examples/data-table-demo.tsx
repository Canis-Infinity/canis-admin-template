"use client"
import { useState } from "react"
import { ArrowUpDown, SlidersHorizontal, MoreHorizontal } from "lucide-react"
import {
  useTable,
  tableFeatures,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowSortingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  createFilteredRowModel,
  createSortedRowModel,
  createPaginatedRowModel,
  filterFn_includesString,
  filterFn_equalsString,
  sortFn_alphanumeric,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { DataPagination } from "@/components/shared/data-pagination"
const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowSortingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
    equalsString: filterFn_equalsString,
  },
  sortFns: { alphanumeric: sortFn_alphanumeric },
})
type Task = {
  id: string
  name: string
  owner: string
  status: string
  priority: string
}
const tasks: Task[] = Array.from({ length: 48 }, (_, i) => ({
  id: `TASK-${String(i + 1).padStart(3, "0")}`,
  name: [
    "更新網站基本資訊",
    "整理通知內容",
    "確認匯入資料",
    "檢查作業紀錄",
    "更新常見問題",
    "整理分類項目",
  ][i % 6],
  owner: ["王小明", "李佳蓉", "陳志偉"][i % 3],
  status: ["待處理", "處理中", "已完成"][i % 3],
  priority: ["一般", "高", "低"][i % 3],
}))
const columns: ColumnDef<typeof features, Task>[] = [
  {
    id: "select",
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="選取本頁全部"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`選取 ${row.original.id}`}
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
  },
  ...(
    [
      ["id", "編號"],
      ["name", "作業名稱"],
      ["owner", "負責人"],
      ["status", "狀態"],
      ["priority", "優先程度"],
    ] as const
  ).map(([key, title]) => ({
    accessorKey: key,
    header: ({
      column,
    }: {
      column: import("@tanstack/react-table").Column<typeof features, Task>
    }) => (
      <Button variant="ghost" size="sm" onClick={() => column.toggleSorting()}>
        {title}
        <ArrowUpDown />
      </Button>
    ),
    filterFn:
      key === "status"
        ? ("equalsString" as const)
        : ("includesString" as const),
    sortingFn: "alphanumeric" as const,
    cell: ({
      row,
    }: {
      row: import("@tanstack/react-table").Row<typeof features, Task>
    }) =>
      key === "status" ? (
        <Badge
          variant="secondary"
          className={
            row.original.status === "已完成"
              ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
              : row.original.status === "處理中"
                ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                : ""
          }
        >
          {row.original.status}
        </Badge>
      ) : (
        row.original[key]
      ),
  })),
]
const labels: Record<string, string> = {
  id: "編號",
  name: "作業名稱",
  owner: "負責人",
  status: "狀態",
  priority: "優先程度",
}
const tableOptions = {
  features,
  data: tasks,
  columns,
  getRowId: (row: Task) => row.id,
  initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
}
export function DataTableDemo() {
  const [detail, setDetail] = useState<Task | null>(null)
  const table = useTable(tableOptions)
  const { pagination, columnFilters } = table.state
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>作業管理</CardTitle>
          <CardDescription>
            48 筆示範資料 · TanStack Table 狀態管理與 shadcn 元件
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-48 flex-1 space-y-2">
              <Label htmlFor="task-search">搜尋作業名稱</Label>
              <Input
                id="task-search"
                value={String(table.getColumn("name")?.getFilterValue() ?? "")}
                onChange={(e) => {
                  table.getColumn("name")?.setFilterValue(e.target.value)
                  table.setPageIndex(0)
                }}
                placeholder="輸入作業名稱…"
              />
            </div>
            <div className="space-y-2">
              <Label>狀態篩選</Label>
              <Select
                items={[
                  { value: "all", label: "全部狀態" },
                  ...["待處理", "處理中", "已完成"].map((value) => ({
                    value,
                    label: value,
                  })),
                ]}
                value={String(
                  table.getColumn("status")?.getFilterValue() ?? "all"
                )}
                onValueChange={(value) => {
                  table
                    .getColumn("status")
                    ?.setFilterValue(value === "all" ? "" : value)
                  table.setPageIndex(0)
                }}
              >
                <SelectTrigger aria-label="狀態篩選">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["all", "待處理", "處理中", "已完成"].map((v) => (
                    <SelectItem key={v} value={v}>
                      {v === "all" ? "全部狀態" : v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                <SlidersHorizontal />
                顯示欄位
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {table
                  .getAllLeafColumns()
                  .filter((c) => c.getCanHide())
                  .map((column) => (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      checked={column.getIsVisible()}
                      onCheckedChange={(checked) =>
                        column.toggleVisibility(checked)
                      }
                    >
                      {labels[column.id]}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {columnFilters.length > 0 && (
              <Button
                variant="ghost"
                onClick={() => {
                  table.resetColumnFilters()
                  table.setPageIndex(0)
                }}
              >
                清除篩選
              </Button>
            )}
          </div>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        header.column.getIsSorted() === "asc"
                          ? "ascending"
                          : header.column.getIsSorted() === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                  <TableHead>
                    <span className="sr-only">操作</span>
                  </TableHead>
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`${row.id} 操作`}
                          />
                        }
                      >
                        <MoreHorizontal />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem
                          onClick={() => setDetail(row.original)}
                        >
                          查看明細
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {table.getRowModel().rows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={table.getVisibleLeafColumns().length + 1}
                    className="h-32 text-center"
                  >
                    沒有符合條件的資料。
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex flex-wrap justify-between gap-4">
          <p role="status" className="text-xs text-muted-foreground">
            已選取 {table.getFilteredSelectedRowModel().rows.length} 筆，共{" "}
            {table.getFilteredRowModel().rows.length} 筆
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={pagination.pageSize}
              onValueChange={(size) => {
                if (size) table.setPageSize(size)
              }}
            >
              <SelectTrigger aria-label="每頁筆數">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 20].map((size) => (
                  <SelectItem key={size} value={size}>
                    每頁 {size} 筆
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <DataPagination
              page={pagination.pageIndex + 1}
              count={table.getPageCount()}
              onChange={(page) => table.setPageIndex(page - 1)}
            />
          </div>
        </CardFooter>
      </Card>
      <Dialog
        open={detail !== null}
        onOpenChange={(open) => {
          if (!open) setDetail(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{detail?.name}</DialogTitle>
            <DialogDescription>
              示範作業明細，不連接業務 API。
            </DialogDescription>
          </DialogHeader>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {detail &&
              Object.entries(detail).map(([key, value]) => (
                <div key={key}>
                  <dt className="text-muted-foreground">{labels[key]}</dt>
                  <dd className="mt-1 font-medium">{value}</dd>
                </div>
              ))}
          </dl>
        </DialogContent>
      </Dialog>
    </>
  )
}
