"use client"
import { useEffect, useState } from "react"
import { z } from "zod"
import { useDemoData } from "@/hooks/use-demo-data"
import { loadDemoFiles, saveDemoFiles } from "@/lib/demo-files"
import { toast } from "@/components/ui/toast"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import {
  TagsInput,
  TagsInputLabel,
  TagsInputList,
  TagsInputItem,
  TagsInputInput,
} from "@/components/ui/tags-input"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadTrigger,
  FileUploadList,
  FileUploadItem,
  FileUploadItemPreview,
  FileUploadItemMetadata,
  FileUploadItemDelete,
} from "@/components/ui/file-upload"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Upload, X } from "lucide-react"
const departments = ["行政管理", "資訊服務", "業務開發", "客服支援"]
const inputsSchema = z.object({
  tags: z.array(z.string()).max(30),
  department: z.string().nullable(),
  amount: z.array(z.number().min(0).max(100)),
  frequency: z.enum(["daily", "weekly", "never"]),
  summary: z.boolean(),
})
const inputsSeed = {
  tags: ["後臺", "範本"],
  department: null,
  amount: [65],
  frequency: "daily" as const,
  summary: true,
}
export function InputsDemo() {
  const {
    data,
    setData,
    error: storageError,
  } = useDemoData("admin-studio:inputs:v1", inputsSchema, inputsSeed)
  const tags = data.tags
  const amount = data.amount
  function setTags(tags: string[]) {
    setData((previous) => ({ ...previous, tags }))
  }
  function setAmount(amount: number[]) {
    setData((previous) => ({ ...previous, amount }))
  }
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState("")
  const [filesReady, setFilesReady] = useState(false)
  const [savingFiles, setSavingFiles] = useState(false)
  useEffect(() => {
    let active = true
    loadDemoFiles()
      .then((saved) => {
        if (active) {
          setFiles(saved)
          setFilesReady(true)
        }
      })
      .catch((failure) => {
        if (active)
          setError(failure instanceof Error ? failure.message : "檔案讀取失敗")
      })
    return () => {
      active = false
    }
  }, [])
  async function changeFiles(next: File[]) {
    setSavingFiles(true)
    try {
      await saveDemoFiles(next)
      setFiles(next)
      setError("")
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "檔案儲存失敗")
    } finally {
      setSavingFiles(false)
    }
  }
  const [code, setCode] = useState("")
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>搜尋選項</CardTitle>
          <CardDescription>Combobox 支援輸入篩選與鍵盤選取</CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="department">所屬部門</FieldLabel>
            <Combobox
              items={departments}
              value={data.department}
              onValueChange={(department) => {
                setData((previous) => ({ ...previous, department }))
              }}
            >
              <ComboboxInput id="department" placeholder="選擇部門…" />
              <ComboboxContent>
                <ComboboxEmpty>找不到符合的部門</ComboboxEmpty>
                <ComboboxList>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>標籤輸入</CardTitle>
          <CardDescription>Dice UI Tags Input，按 Enter 新增</CardDescription>
        </CardHeader>
        <CardContent>
          <TagsInput value={tags} onValueChange={setTags} className="w-full">
            <TagsInputLabel>專案標籤</TagsInputLabel>
            <TagsInputList>
              {tags.map((tag) => (
                <TagsInputItem key={tag} value={tag}>
                  {tag}
                </TagsInputItem>
              ))}
              <TagsInputInput placeholder="輸入標籤…" />
            </TagsInputList>
          </TagsInput>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>選擇與滑桿</CardTitle>
          <CardDescription>Radio Group、Checkbox 與 Slider</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Field>
            <FieldLabel>通知頻率</FieldLabel>
            <RadioGroup
              value={data.frequency}
              onValueChange={(frequency) => {
                if (
                  frequency === "daily" ||
                  frequency === "weekly" ||
                  frequency === "never"
                )
                  setData((previous) => ({ ...previous, frequency }))
              }}
              aria-label="通知頻率"
            >
              {[
                ["daily", "每日"],
                ["weekly", "每週"],
                ["never", "不通知"],
              ].map(([value, label]) => (
                <Field key={value} orientation="horizontal">
                  <RadioGroupItem id={value} value={value} />
                  <FieldLabel htmlFor={value}>{label}</FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          </Field>
          <Field orientation="horizontal">
            <Checkbox
              id="notify-summary"
              checked={data.summary}
              onCheckedChange={(summary) => {
                setData((previous) => ({ ...previous, summary }))
              }}
            />
            <FieldLabel htmlFor="notify-summary">附上作業摘要</FieldLabel>
          </Field>
          <Field>
            <FieldLabel>預算使用比例：{amount[0]}%</FieldLabel>
            <Slider
              value={amount}
              onValueChange={(value) =>
                setAmount(Array.isArray(value) ? value : [value])
              }
              aria-label="預算使用比例"
            />
          </Field>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>一次性驗證碼</CardTitle>
          <CardDescription>
            本機驗證流程，示範驗證碼為 123456，不提供身分驗證服務
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <InputOTP
            maxLength={6}
            pattern="^[0-9]*$"
            value={code}
            onChange={setCode}
            aria-label="六位數驗證碼"
          >
            <InputOTPGroup>
              {[0, 1, 2].map((index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              {[3, 4, 5].map((index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <p role="status" className="text-sm text-muted-foreground">
            已輸入 {code.length} 位數
          </p>
          <Button
            disabled={code.length !== 6}
            onClick={() =>
              toast.add({
                title: code === "123456" ? "示範驗證通過" : "驗證碼不正確",
                description: "此操作不會建立登入狀態。",
                type: code === "123456" ? "success" : "error",
              })
            }
          >
            驗證示範碼
          </Button>
        </CardContent>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>檔案上傳</CardTitle>
          <CardDescription>
            Dice UI File
            Upload，支援拖放、預覽與移除；檔案保存在目前瀏覽器，不傳送至伺服器。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FileUpload
            value={files}
            onValueChange={changeFiles}
            disabled={!filesReady || savingFiles}
            multiple
            maxFiles={3}
            maxSize={5 * 1024 * 1024}
            accept="image/*,.pdf"
            onFileReject={(_, message) => setError(message)}
            onFileAccept={() => setError("")}
            label="選擇示範檔案"
          >
            <FileUploadDropzone>
              <Upload className="size-6 text-muted-foreground" />
              <p className="text-sm">拖放圖片或 PDF 至此處</p>
              <FieldDescription>
                最多 3 個檔案，每個檔案上限 5 MB。
              </FieldDescription>
              <FileUploadTrigger render={<Button variant="outline" />}>
                選擇檔案
              </FileUploadTrigger>
            </FileUploadDropzone>
            <FileUploadList>
              {files.map((file, index) => (
                <FileUploadItem key={`${file.name}-${index}`} value={file}>
                  <FileUploadItemPreview />
                  <FileUploadItemMetadata />
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`下載 ${file.name}`}
                    onClick={() => {
                      const url = URL.createObjectURL(file)
                      const link = document.createElement("a")
                      link.href = url
                      link.download = file.name
                      link.click()
                      setTimeout(() => URL.revokeObjectURL(url), 1000)
                    }}
                  >
                    下載
                  </Button>
                  <FileUploadItemDelete
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`移除 ${file.name}`}
                      />
                    }
                  >
                    <X />
                  </FileUploadItemDelete>
                </FileUploadItem>
              ))}
            </FileUploadList>
          </FileUpload>
          <FieldError>{error || storageError}</FieldError>
        </CardContent>
      </Card>
    </div>
  )
}
