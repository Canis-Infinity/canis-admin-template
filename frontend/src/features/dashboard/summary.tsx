"use client"
import { useAccessData } from "@/features/access-control"
import { useTasks } from "@/features/tasks"
import {
  Card,
  CardHeader,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
export function DashboardSummary() {
  const { data: access, error: accessError } = useAccessData()
  const { data: tasks, error: taskError } = useTasks()
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "啟用使用者",
            value: access.users.filter((user) => user.status === "啟用").length,
          },
          { label: "角色數量", value: access.roles.length },
          {
            label: "待完成作業",
            value: tasks.filter((task) => task.status !== "已完成").length,
          },
          {
            label: "已完成作業",
            value: tasks.filter((task) => task.status === "已完成").length,
          },
        ].map((item) => (
          <Card key={item.label}>
            <CardHeader>
              <CardDescription>{item.label}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold" aria-label={item.label}>
                {item.value}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                依本機保存的資料即時更新
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      {(accessError || taskError) && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          {accessError || taskError}
        </p>
      )}
    </>
  )
}
