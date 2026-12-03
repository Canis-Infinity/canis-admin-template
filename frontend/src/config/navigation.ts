import {
  CircleGauge,
  Users,
  Settings2,
  PanelsTopLeft,
  ChartNoAxesCombined,
} from "lucide-react"
export const navigation = [
  {
    href: "/dashboard",
    label: "工作總覽",
    icon: CircleGauge,
    group: "工作空間",
  },
  { href: "/users", label: "使用者", icon: Users, group: "工作空間" },
  {
    href: "/dictionaries",
    label: "字典檔設定",
    icon: Settings2,
    group: "系統管理",
  },
  {
    href: "/permissions",
    label: "權限設定",
    icon: Settings2,
    group: "系統管理",
  },
  { href: "/settings", label: "偏好設定", icon: Settings2, group: "系統管理" },
  {
    href: "/components/gallery",
    label: "元件總覽",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/data-table",
    label: "Data Table",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/data-grid",
    label: "Data Grid",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/inputs",
    label: "輸入與上傳",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/feedback",
    label: "提示與互動",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/media-player",
    label: "Media Player",
    icon: PanelsTopLeft,
    group: "元件展示",
  },
  {
    href: "/components/carousel",
    label: "輪播圖",
    icon: PanelsTopLeft,
    group: "元件展示",
  },
  {
    href: "/components/charts",
    label: "圖表",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/tables",
    label: "資料表",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/components/forms",
    label: "表單與元件",
    icon: ChartNoAxesCombined,
    group: "元件展示",
  },
  {
    href: "/states",
    label: "頁面狀態",
    icon: PanelsTopLeft,
    group: "頁面範例",
  },
  { href: "/login", label: "登入", icon: PanelsTopLeft, group: "頁面範例" },
  { href: "/register", label: "註冊", icon: PanelsTopLeft, group: "頁面範例" },
  {
    href: "/forgot-password",
    label: "忘記密碼",
    icon: PanelsTopLeft,
    group: "頁面範例",
  },
]
export const sidebarGroups = [
  { label: "系統管理", icon: Settings2 },
  { label: "元件展示", icon: ChartNoAxesCombined },
  { label: "頁面範例", icon: PanelsTopLeft },
]
export const stateLabels: Record<string, string> = {
  loading: "載入中",
  "404": "找不到頁面",
  "500": "系統錯誤",
  "503": "服務暫停",
}
