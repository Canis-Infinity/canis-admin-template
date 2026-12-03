import { Badge } from "@/components/ui/badge"
import { permissionModules, permissionActions } from "./model"

export function PermissionSummary({ permissions }: { permissions: string[] }) {
  return (
    <dl className="divide-y rounded-lg border px-4">
      {permissionModules.map((module) => {
        const actions = permissionActions.filter((action) =>
          permissions.includes(`${module.id}:${action.id}`)
        )
        return (
          <div
            key={module.id}
            className="flex flex-wrap items-center justify-between gap-3 py-3"
            aria-label={`${module.label}：${actions.map((action) => action.label).join("、") || "無權限"}`}
          >
            <dt className="text-sm font-medium">{module.label}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {actions.length ? (
                actions.map((action) => (
                  <Badge key={action.id} variant="secondary">
                    {action.label}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">無權限</span>
              )}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
