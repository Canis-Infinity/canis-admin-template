"use client"
import { useState } from "react"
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
export function InputsDemo() {
  const [tags, setTags] = useState(["後臺", "範本"])
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState("")
  const [amount, setAmount] = useState<number[]>([65])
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
            <Combobox items={departments}>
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
            <RadioGroup defaultValue="daily" aria-label="通知頻率">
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
            <Checkbox id="notify-summary" defaultChecked />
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
          <CardDescription>Input OTP 畫面示範，沒有驗證服務</CardDescription>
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
        </CardContent>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>檔案上傳</CardTitle>
          <CardDescription>
            Dice UI File
            Upload，支援拖放、預覽與移除；檔案僅保留在記憶體，不傳送至伺服器。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FileUpload
            value={files}
            onValueChange={setFiles}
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
          <FieldError>{error}</FieldError>
        </CardContent>
      </Card>
    </div>
  )
}
