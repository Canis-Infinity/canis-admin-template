import type { Metadata } from "next"
import { UsersDemo } from "@/features/users/users-demo"
export const metadata: Metadata = { title: "使用者" }
export default function UsersPage() {
  return (
    <>
      <UsersDemo />
    </>
  )
}
