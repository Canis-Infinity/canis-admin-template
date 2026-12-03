"use client"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table"
import {
  permissionModules,
  permissionActions,
  permissionKeys,
} from "@/features/access-control"
export function PermissionMatrix({
  value,
  onChange,
  disabled = false,
}: {
  value: string[]
  onChange: (keys: string[]) => void
  disabled?: boolean
}) {
  function selection(keys: string[]) {
    const count = keys.filter((key) => value.includes(key)).length
    return {
      checked: count === keys.length,
      indeterminate: count > 0 && count < keys.length,
    }
  }
  function toggle(keys: string[], checked: boolean) {
    onChange(
      checked
        ? [...new Set([...value, ...keys])]
        : value.filter((key) => !keys.includes(key))
    )
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={disabled}
                aria-label="全部權限"
                {...selection(permissionKeys)}
                onCheckedChange={(checked) => toggle(permissionKeys, checked)}
              />
              模組
            </div>
          </TableHead>
          {permissionActions.map((action) => (
            <TableHead key={action.id}>
              <div className="flex items-center gap-2">
                <Checkbox
                  disabled={disabled}
                  aria-label={`全部${action.label}權限`}
                  {...selection(
                    permissionModules.map(
                      (module) => `${module.id}:${action.id}`
                    )
                  )}
                  onCheckedChange={(checked) =>
                    toggle(
                      permissionModules.map(
                        (module) => `${module.id}:${action.id}`
                      ),
                      checked
                    )
                  }
                />
                {action.label}
              </div>
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {permissionModules.map((module) => (
          <TableRow key={module.id}>
            <TableCell>
              <div className="flex items-center gap-2">
                <Checkbox
                  disabled={disabled}
                  aria-label={`${module.label}全部權限`}
                  {...selection(
                    permissionActions.map(
                      (action) => `${module.id}:${action.id}`
                    )
                  )}
                  onCheckedChange={(checked) =>
                    toggle(
                      permissionActions.map(
                        (action) => `${module.id}:${action.id}`
                      ),
                      checked
                    )
                  }
                />
                {module.label}
              </div>
            </TableCell>
            {permissionActions.map((action) => (
              <TableCell key={action.id}>
                <Checkbox
                  disabled={disabled}
                  aria-label={`${module.label}：${action.label}`}
                  checked={value.includes(`${module.id}:${action.id}`)}
                  onCheckedChange={(checked) =>
                    toggle([`${module.id}:${action.id}`], checked)
                  }
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
