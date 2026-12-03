import type { Metadata } from "next"
import { DataTableDemo } from "@/features/examples/data-table-demo"
export const metadata: Metadata = { title: "Data Table" }
export default function Page() {
  return <DataTableDemo />
}
