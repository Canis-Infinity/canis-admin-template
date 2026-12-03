import type { Metadata } from "next"
import { DictionaryManager } from "@/features/dictionaries/dictionary-manager"
export const metadata: Metadata = { title: "字典檔設定" }
export default function DictionariesPage() {
  return <DictionaryManager />
}
