import type { Metadata } from "next"
import { AuthForm } from "@/features/auth/auth-form"
export const metadata: Metadata = { title: "登入" }
export default function Page() {
  return <AuthForm mode="login" />
}
