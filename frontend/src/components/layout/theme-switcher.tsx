"use client"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
const subscribe = () => () => {}
export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      spacing={0}
      value={mounted && theme ? [theme] : []}
      onValueChange={(values) => {
        if (values[0]) setTheme(values[0])
      }}
      aria-label="顯示主題"
    >
      {[
        { value: "light", label: "淺色", icon: Sun },
        { value: "dark", label: "深色", icon: Moon },
        { value: "system", label: "跟隨系統", icon: Monitor },
      ].map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={label}
          title={label}
        >
          <Icon className="size-4" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
