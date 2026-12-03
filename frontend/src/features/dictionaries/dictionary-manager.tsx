"use client"
import { useEffect, useState } from "react"
import { BookOpen, Plus, Save, Trash2, WandSparkles } from "lucide-react"
import { PageHeading } from "@/components/shared/page-heading"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldGroup,
  FieldError,
} from "@/components/ui/field"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardAction,
} from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"
import { dictionarySchema, type Dictionary } from "./schema"
import { useDictionaries } from "./use-dictionaries"
const blank: Dictionary = {
  keystr: "",
  category: "",
  description: "",
  jsonvalue: "",
}
export function DictionaryManager() {
  const { data, invalid, save } = useDictionaries()
  const [query, setQuery] = useState("")
  const [original, setOriginal] = useState<Dictionary | null>(null)
  const [form, setForm] = useState<Dictionary>(blank)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [confirmation, setConfirmation] = useState<
    { kind: "discard"; item: Dictionary | null } | { kind: "delete" } | null
  >(null)
  const dirty = JSON.stringify(form) !== JSON.stringify(original ?? blank)
  const categories = [...new Set(data.map((item) => item.category))].sort(
    (a, b) => a.localeCompare(b, "zh-Hant")
  )
  const matching = data.filter((item) =>
    `${item.category} ${item.keystr} ${item.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  )
  useEffect(() => {
    if (!dirty) return
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ""
    }
    window.addEventListener("beforeunload", onLeave)
    return () => window.removeEventListener("beforeunload", onLeave)
  }, [dirty])
  function applySelection(item: Dictionary | null) {
    setOriginal(item)
    setForm(item ? { ...item } : { ...blank })
    setError("")
    setMessage("")
  }
  function select(item: Dictionary | null) {
    if (dirty) setConfirmation({ kind: "discard", item })
    else applySelection(item)
  }
  function submit() {
    setError("")
    setMessage("")
    if (invalid) {
      setError(
        "本機資料無法讀取，為避免覆蓋原始資料，請先備份並修復瀏覽器儲存內容。"
      )
      return
    }
    const parsed = dictionarySchema.safeParse(form)
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    if (!original && data.some((item) => item.keystr === parsed.data.keystr)) {
      setError("鍵值已存在，請使用其他鍵值。")
      return
    }
    if (original && !data.some((item) => item.keystr === original.keystr)) {
      setError("這筆設定已被其他分頁刪除，請重新選取或新增。")
      return
    }
    const value = {
      ...parsed.data,
      keystr: original?.keystr ?? parsed.data.keystr,
      jsonvalue: JSON.stringify(JSON.parse(parsed.data.jsonvalue), null, 2),
    }
    try {
      save(
        original
          ? data.map((item) => (item.keystr === original.keystr ? value : item))
          : [...data, value]
      )
      setOriginal(value)
      setForm(value)
      setMessage("字典設定已儲存至目前瀏覽器。")
    } catch {
      setError("儲存失敗，請確認瀏覽器允許本機儲存且空間足夠。")
    }
  }
  function remove() {
    if (!original || invalid) return
    try {
      save(data.filter((item) => item.keystr !== original.keystr))
      setOriginal(null)
      setForm({ ...blank })
      setMessage("字典設定已刪除。")
      setError("")
    } catch {
      setError("刪除失敗，請檢查本機儲存設定。")
    }
  }
  function formatJson() {
    try {
      setForm({
        ...form,
        jsonvalue: JSON.stringify(JSON.parse(form.jsonvalue), null, 2),
      })
      setError("")
    } catch {
      setError("JSON 格式有誤，請檢查引號、逗號與括號。")
    }
  }
  return (
    <>
      <PageHeading
        title="字典檔設定"
        description="以分類與唯一鍵值管理 JSON 設定，集中維護各功能使用的共用參數。"
      >
        <Button variant="outline" onClick={() => select(null)}>
          <Plus />
          新增設定
        </Button>
      </PageHeading>
      <Alert className="mb-6" role="note">
        <AlertDescription>
          本機示範：資料僅保留在此瀏覽器，尚未同步至後端。請勿存放密碼或 API
          金鑰。
        </AlertDescription>
      </Alert>
      {invalid && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>
            本機字典格式無法讀取，目前顯示示範內容，暫停儲存以保留原始資料。
          </AlertDescription>
        </Alert>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(240px,1fr)_minmax(0,2.3fr)]">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>字典列表</CardTitle>
            <CardAction>
              <Badge variant="secondary">{data.length} 設定</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-4">
            <Field>
              <FieldLabel htmlFor="dictionary-search" className="sr-only">
                搜尋字典設定
              </FieldLabel>
              <Input
                id="dictionary-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋鍵值、分類或說明…"
              />
            </Field>
            <nav
              aria-label="字典設定列表"
              className="max-h-[580px] overflow-y-auto"
            >
              <Accordion
                key={categories.join("|") + Boolean(query)}
                multiple
                defaultValue={categories}
              >
                {categories.map((category) => {
                  const items = matching.filter(
                    (item) => item.category === category
                  )
                  if (!items.length) return null
                  return (
                    <AccordionItem key={category} value={category}>
                      <AccordionTrigger>
                        <span className="flex min-w-0 items-center gap-2">
                          <BookOpen className="size-4 shrink-0 text-muted-foreground" />
                          <span className="truncate">{category}</span>
                          <Badge variant="secondary">{items.length}</Badge>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="ml-2 border-l pl-2">
                          {items
                            .toSorted((a, b) =>
                              a.keystr.localeCompare(b.keystr)
                            )
                            .map((item) => (
                              <Button
                                key={item.keystr}
                                variant="ghost"
                                onClick={() => select(item)}
                                aria-current={
                                  original?.keystr === item.keystr
                                    ? "true"
                                    : undefined
                                }
                                className={cn(
                                  "my-1 h-auto w-full flex-col items-start gap-1 py-2.5 text-left whitespace-normal",
                                  original?.keystr === item.keystr &&
                                    "bg-accent"
                                )}
                              >
                                <span>{item.description}</span>
                                <span className="max-w-full truncate font-mono text-xs font-normal text-muted-foreground">
                                  {item.keystr}
                                </span>
                              </Button>
                            ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  )
                })}
              </Accordion>
              {!matching.length && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  沒有符合條件的設定。
                </p>
              )}
            </nav>
          </CardContent>
        </Card>
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              字典設定
              <Badge variant="secondary">{original ? "編輯中" : "新增"}</Badge>
              {dirty && <Badge variant="outline">未儲存</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                submit()
              }}
            >
              <FieldGroup>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="dictionary-key">鍵值</FieldLabel>
                    <Input
                      id="dictionary-key"
                      name="keystr"
                      required
                      maxLength={50}
                      disabled={!!original}
                      value={form.keystr}
                      onChange={(e) =>
                        setForm({ ...form, keystr: e.target.value })
                      }
                      placeholder="例如 site_settings"
                      className="font-mono"
                    />
                    <FieldDescription>
                      建立後不可修改，且不可與其他設定重複。
                    </FieldDescription>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="dictionary-category">分類</FieldLabel>
                    <Input
                      id="dictionary-category"
                      required
                      maxLength={50}
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      placeholder="輸入分類名稱"
                    />
                    <FieldDescription>
                      相同分類會自動整理至同一個群組。
                    </FieldDescription>
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="dictionary-description">說明</FieldLabel>
                  <Input
                    id="dictionary-description"
                    required
                    maxLength={50}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="簡短說明這筆設定的用途"
                  />
                </Field>
                <Field>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <FieldLabel htmlFor="dictionary-json">JSON 內容</FieldLabel>
                    <Button
                      variant="ghost"
                      size="sm"
                      type="button"
                      onClick={formatJson}
                    >
                      <WandSparkles />
                      格式化 JSON
                    </Button>
                  </div>
                  <Textarea
                    id="dictionary-json"
                    required
                    maxLength={100000}
                    spellCheck={false}
                    rows={16}
                    value={form.jsonvalue}
                    onChange={(e) =>
                      setForm({ ...form, jsonvalue: e.target.value })
                    }
                    placeholder={'{\n  "enabled": true\n}'}
                    className="min-h-80 resize-y font-mono text-[13px] leading-6"
                  />
                  <FieldDescription>
                    支援 JSON 物件、陣列與其他合法值，儲存時會檢查並格式化。
                  </FieldDescription>
                </Field>
                <FieldError>{error}</FieldError>
                <p role="status" className="text-sm text-muted-foreground">
                  {message}
                </p>
                <div className="flex flex-wrap items-center gap-2 border-t pt-4">
                  <Button type="submit">
                    <Save />
                    儲存設定
                  </Button>
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => select(null)}
                  >
                    清空
                  </Button>
                  {original && (
                    <Button
                      variant="destructive"
                      type="button"
                      disabled={invalid}
                      onClick={() => setConfirmation({ kind: "delete" })}
                      className="ml-auto"
                    >
                      <Trash2 />
                      刪除此設定
                    </Button>
                  )}
                </div>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
      <AlertDialog
        open={confirmation !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmation(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmation?.kind === "delete"
                ? "刪除字典設定？"
                : "捨棄尚未儲存的變更？"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirmation?.kind === "delete"
                ? `確定刪除「${original?.description}」？此操作無法復原。`
                : "切換設定將清除目前未儲存的內容。"}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (confirmation?.kind === "delete") remove()
                else if (confirmation) applySelection(confirmation.item)
                setConfirmation(null)
              }}
            >
              {confirmation?.kind === "delete" ? "確認刪除" : "捨棄變更"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
