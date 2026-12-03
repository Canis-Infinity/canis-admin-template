"use client"
import Link from "next/link"
import { useState } from "react"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
} from "@/components/ui/field"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
type Mode = "login" | "register" | "forgot-password"
const content = {
  login: {
    title: "登入",
    description: "歡迎回來，請輸入你的帳號資料。",
    action: "登入",
  },
  register: {
    title: "建立帳號",
    description: "填寫基本資料，開始使用工作空間。",
    action: "建立帳號",
  },
  "forgot-password": {
    title: "忘記密碼",
    description: "輸入電子郵件以申請重設密碼。",
    action: "傳送重設連結",
  },
}
const emailSchema = z.email("請輸入有效的電子郵件地址")
export function AuthForm({ mode }: { mode: Mode }) {
  const [error, setError] = useState("")
  const [complete, setComplete] = useState(false)
  const item = content[mode]
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-2">
        <CardTitle>
          <h1 className="text-2xl font-semibold">{item.title}</h1>
        </CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          noValidate
          onChange={() => {
            setError("")
            setComplete(false)
          }}
          onSubmit={(e) => {
            e.preventDefault()
            setError("")
            setComplete(false)
            const data = Object.fromEntries(new FormData(e.currentTarget))
            const schema =
              mode === "forgot-password"
                ? z.object({ email: emailSchema })
                : mode === "register"
                  ? z
                      .object({
                        name: z
                          .string()
                          .trim()
                          .min(1, "請輸入姓名")
                          .max(50, "姓名不可超過 50 字"),
                        email: emailSchema,
                        password: z
                          .string()
                          .min(8, "密碼至少需要 8 個字元")
                          .max(128, "密碼不可超過 128 個字元"),
                        confirm: z.string(),
                      })
                      .refine((value) => value.password === value.confirm, {
                        message: "兩次輸入的密碼不一致",
                      })
                  : z.object({
                      email: emailSchema,
                      password: z.string().min(1, "請輸入密碼"),
                    })
            const result = schema.safeParse(data)
            if (!result.success) {
              setError(result.error.issues[0].message)
              return
            }
            setComplete(true)
          }}
        >
          <FieldGroup>
            {mode === "register" && (
              <Field>
                <FieldLabel htmlFor="auth-name">姓名</FieldLabel>
                <Input
                  id="auth-name"
                  name="name"
                  autoComplete="name"
                  placeholder="王小明"
                  required
                  maxLength={50}
                />
              </Field>
            )}
            <Field>
              <FieldLabel htmlFor="auth-email">電子郵件</FieldLabel>
              <Input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
              />
            </Field>
            {mode !== "forgot-password" && (
              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="auth-password">密碼</FieldLabel>
                  {mode === "login" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      nativeButton={false}
                      role="link"
                      render={<Link href="/forgot-password" />}
                    >
                      忘記密碼？
                    </Button>
                  )}
                </div>
                <Input
                  id="auth-password"
                  name="password"
                  type="password"
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  required
                  maxLength={128}
                />
              </Field>
            )}
            {mode === "register" && (
              <Field>
                <FieldLabel htmlFor="auth-confirm">確認密碼</FieldLabel>
                <Input
                  id="auth-confirm"
                  name="confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  maxLength={128}
                />
              </Field>
            )}
            <FieldError>{error}</FieldError>
            {complete && (
              <Alert role="status">
                <AlertTitle>表單驗證通過</AlertTitle>
                <AlertDescription>
                  {mode === "forgot-password"
                    ? "這是畫面示範，尚未寄送重設郵件。"
                    : "這是畫面示範，尚未建立帳號或登入工作階段。"}
                </AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full">
              {item.action}
            </Button>
          </FieldGroup>
        </form>
        <p className="mt-5 text-xs leading-6 text-muted-foreground">
          此頁為版型示範，尚未連接帳號服務。輸入內容不會傳送或儲存。
        </p>
      </CardContent>
      <CardFooter className="justify-center gap-1">
        <span className="text-sm text-muted-foreground">
          {mode === "login" ? "還沒有帳號？" : "已有帳號？"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          role="link"
          render={<Link href={mode === "login" ? "/register" : "/login"} />}
        >
          {mode === "login" ? "建立帳號" : "返回登入"}
        </Button>
      </CardFooter>
    </Card>
  )
}
