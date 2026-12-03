"use client"
import { useState } from "react"
import { toast } from "@/components/ui/toast"
import { z } from "zod"
import { useDemoData } from "@/hooks/use-demo-data"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
} from "@/components/ui/field"
const profileSchema = z.object({
  name: z.string().trim().min(1, "請填寫顯示名稱").max(50),
  email: z.email("請填寫有效的電子郵件"),
  bio: z.string().max(500),
  notify: z.boolean(),
})
type Profile = z.infer<typeof profileSchema>
const initial = {
  name: "王小明",
  email: "member1@example.com",
  bio: "",
  notify: true,
}
export function ProfileForm() {
  const { data, setData, error } = useDemoData(
    "admin-studio:profile:v1",
    profileSchema,
    initial
  )
  return (
    <Card>
      <CardHeader>
        <CardTitle>個人資料表單</CardTitle>
        <CardDescription>
          設定保存於目前瀏覽器，與偏好設定頁共用。
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <ProfileEditor
          key={JSON.stringify(data)}
          initial={data}
          onSave={(value) => {
            const failure = setData(value)
            if (!failure) toast.add({ title: "個人資料已儲存於本機。" })
            return failure
          }}
        />
      </CardContent>
    </Card>
  )
}
function ProfileEditor({
  initial,
  onSave,
}: {
  initial: Profile
  onSave: (profile: Profile) => string | null
}) {
  const [value, setValue] = useState(initial)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  return (
    <form
      noValidate
      className="max-w-xl"
      onSubmit={(event) => {
        event.preventDefault()
        const result = profileSchema.safeParse(value)
        if (!result.success) {
          setError(result.error.issues[0].message)
          return
        }
        const failure = onSave(result.data)
        setError(failure ?? "")
        if (!failure) setMessage("個人資料已儲存於本機。")
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="demo-name">顯示名稱</FieldLabel>
          <Input
            id="demo-name"
            value={value.name}
            onChange={(event) =>
              setValue((previous) => ({
                ...previous,
                name: event.target.value,
              }))
            }
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="demo-email">電子郵件</FieldLabel>
          <Input
            id="demo-email"
            type="email"
            value={value.email}
            onChange={(event) =>
              setValue((previous) => ({
                ...previous,
                email: event.target.value,
              }))
            }
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="demo-bio">個人簡介</FieldLabel>
          <Textarea
            id="demo-bio"
            maxLength={500}
            value={value.bio}
            onChange={(event) =>
              setValue((previous) => ({ ...previous, bio: event.target.value }))
            }
          />
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="demo-notify">接收作業通知</FieldLabel>
          <Switch
            id="demo-notify"
            checked={value.notify}
            onCheckedChange={(notify) =>
              setValue((previous) => ({ ...previous, notify }))
            }
          />
        </Field>
        <FieldError>{error}</FieldError>
        <p role="status" className="text-sm text-muted-foreground">
          {message}
        </p>
        <div className="flex gap-2">
          <Button type="submit">儲存變更</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setValue(initial)
              setError("")
              setMessage("已還原已儲存的內容。")
            }}
          >
            重設
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
