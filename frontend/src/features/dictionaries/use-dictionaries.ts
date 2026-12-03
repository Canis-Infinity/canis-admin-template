"use client"
import { useMemo, useSyncExternalStore } from "react"
import {
  dictionariesSchema,
  initialDictionaries,
  type Dictionary,
} from "./schema"
const key = "admin-studio:json-dictionaries:v1"
const eventName = "admin-studio:json-dictionaries-changed"
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(eventName, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(eventName, callback)
  }
}
function snapshot() {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
export function useDictionaries() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null)
  const result = useMemo(() => {
    if (raw === null) return { data: initialDictionaries, invalid: false }
    try {
      const parsed = dictionariesSchema.safeParse(JSON.parse(raw))
      if (parsed.success) return { data: parsed.data, invalid: false }
    } catch {}
    return { data: initialDictionaries, invalid: true }
  }, [raw])
  function save(data: Dictionary[]) {
    const parsed = dictionariesSchema.parse(data)
    localStorage.setItem(key, JSON.stringify(parsed))
    window.dispatchEvent(new Event(eventName))
  }
  return { ...result, save }
}
