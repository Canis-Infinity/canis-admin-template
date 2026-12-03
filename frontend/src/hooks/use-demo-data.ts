"use client"
import { useCallback, useMemo, useSyncExternalStore } from "react"
import type { z } from "zod"
import { toast } from "@/components/ui/toast"
const eventName = "admin-studio:demo-data-changed"
const unavailable = "__storage_unavailable__"
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener)
  window.addEventListener(eventName, listener)
  return () => {
    window.removeEventListener("storage", listener)
    window.removeEventListener(eventName, listener)
  }
}
function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return unavailable
  }
}
function decode<T>(
  raw: string | null,
  schema: z.ZodType<T>,
  seed: T
): { data: T; error: string | null } {
  if (raw === null) return { data: seed, error: null }
  if (raw === unavailable)
    return {
      data: seed,
      error: "瀏覽器無法存取本機儲存，請確認隱私與儲存設定。",
    }
  try {
    return { data: schema.parse(JSON.parse(raw)), error: null }
  } catch {
    return {
      data: seed,
      error:
        "本機資料格式不相容或已損毀。為避免覆寫，請先匯出備份，再至偏好設定重設示範資料。",
    }
  }
}
/** Versioned, validated browser persistence. Updates always read the latest snapshot. */
export function useDemoData<T>(key: string, schema: z.ZodType<T>, seed: T) {
  const snapshot = useCallback(() => read(key), [key])
  const raw = useSyncExternalStore(subscribe, snapshot, () => null)
  const result = useMemo(() => decode(raw, schema, seed), [raw, schema, seed])
  const setData = useCallback(
    (update: T | ((previous: T) => T)): string | null => {
      try {
        const current = decode(read(key), schema, seed)
        if (current.error) throw new Error(current.error)
        const result = schema.safeParse(
          typeof update === "function"
            ? (update as (previous: T) => T)(current.data)
            : update
        )
        if (!result.success) throw new Error(result.error.issues[0].message)
        const next = result.data
        localStorage.setItem(key, JSON.stringify(next))
        window.dispatchEvent(new Event(eventName))
        return null
      } catch (error) {
        const message =
          error instanceof Error && !("issues" in error)
            ? error.message
            : "資料驗證失敗，未儲存變更。"
        toast.add({ title: "無法儲存", description: message, type: "error" })
        return message
      }
    },
    [key, schema, seed]
  )
  return { ...result, setData }
}
export function notifyDemoDataChanged() {
  window.dispatchEvent(new Event(eventName))
}
