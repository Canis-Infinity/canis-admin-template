import type { Metadata } from "next"
import { AuthForm } from "@/features/auth/auth-form"
export const metadata: Metadata = { title: "註冊" }
export default function Page() {
  return <AuthForm mode="register" />
}
