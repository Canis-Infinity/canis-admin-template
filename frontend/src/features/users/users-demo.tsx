"use client"
import { useState } from "react"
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
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { DataPagination } from "@/components/shared/data-pagination"
const names = [
  "王小明",
  "李佳蓉",
  "陳志偉",
  "林怡君",
  "張育誠",
  "黃雅婷",
  "吳柏翰",
  "劉欣怡",
  "蔡承恩",
  "楊子晴",
  "許家豪",
  "鄭詠心",
]
const members = names.map((name, index) => ({
  id: `USR-${String(index + 1).padStart(3, "0")}`,
  name,
  email: `member${index + 1}@example.com`,
  department: ["資訊服務", "行政管理", "專案執行"][index % 3],
  status: index % 5 === 4 ? "停用" : "啟用",
}))
const statusItems = [
  { value: "all", label: "全部狀態" },
  { value: "啟用", label: "啟用" },
  { value: "停用", label: "停用" },
]
export function UsersDemo() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [page, setPage] = useState(1)
  const filtered = members.filter(
    (member) =>
      (status === "all" || member.status === status) &&
      Object.values(member)
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  const count = Math.max(1, Math.ceil(filtered.length / 5))
  const current = Math.min(page, count)
  return (
    <Card>
      <CardHeader>
        <CardTitle>團隊成員</CardTitle>
        <CardDescription>
          12 筆假資料，僅供版型展示，未連接帳號系統。
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <Label htmlFor="user-search">搜尋使用者</Label>
            <Input
              id="user-search"
              placeholder="搜尋姓名、電子郵件或部門…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
            />
          </div>
          <Select
            items={statusItems}
            value={status}
            onValueChange={(value) => {
              setStatus(value ?? "all")
              setPage(1)
            }}
          >
            <SelectTrigger aria-label="使用者狀態">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>成員</TableHead>
              <TableHead>電子郵件</TableHead>
              <TableHead>部門</TableHead>
              <TableHead>狀態</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice((current - 1) * 5, current * 5).map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {member.id}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{member.email}</TableCell>
                <TableCell>{member.department}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={
                      member.status === "啟用"
                        ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : undefined
                    }
                  >
                    {member.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-24 text-center text-muted-foreground"
                >
                  沒有符合條件的使用者。
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex flex-wrap justify-between gap-4">
        <p role="status" className="text-sm text-muted-foreground">
          共 {filtered.length} 位成員
        </p>
        <DataPagination page={current} count={count} onChange={setPage} />
      </CardFooter>
    </Card>
  )
}
