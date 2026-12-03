import type { Metadata } from "next"
import { AuthForm } from "@/features/auth/auth-form"
export const metadata: Metadata = { title: "忘記密碼" }
export default function Page() {
  return <AuthForm mode="forgot-password" />
}
