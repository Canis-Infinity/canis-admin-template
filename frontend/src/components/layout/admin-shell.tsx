"use client"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Fragment, useState } from "react"
import { ChevronRight, CircleCheck } from "lucide-react"
import { navigation, sidebarGroups, stateLabels } from "@/config/navigation"
import { ThemeSwitcher } from "./theme-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

function NestedMenu({ group }: { group: (typeof sidebarGroups)[number] }) {
  const pathname = usePathname()
  const { state, setOpen, setOpenMobile } = useSidebar()
  const items = navigation.filter((item) => item.group === group.label)
  const active = items.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  )
  const [open, setExpanded] = useState(active)
  const Icon = group.icon
  return (
    <Collapsible
      open={open}
      onOpenChange={(next) => {
        if (state === "collapsed") {
          setOpen(true)
          setExpanded(true)
        } else setExpanded(next)
      }}
      render={<SidebarMenuItem />}
    >
      <CollapsibleTrigger
        render={<SidebarMenuButton tooltip={group.label} isActive={active} />}
      >
        <Icon />
        <span>{group.label}</span>
        <ChevronRight
          className={cn(
            "ml-auto transition-transform duration-200",
            open && "rotate-90"
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
        <SidebarMenuSub>
          {items.map((item) => (
            <SidebarMenuSubItem key={item.href}>
              <SidebarMenuSubButton
                render={<Link href={item.href} />}
                isActive={
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                }
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpenMobile(false)}
              >
                <span>{item.label}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}
function WorkspaceSidebar() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <Image
                src="/icons/brand.svg"
                alt=""
                width={32}
                height={32}
                className="shrink-0 rounded-lg"
              />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">Admin Studio</span>
                <span className="truncate text-xs text-muted-foreground">
                  管理工作空間
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>工作空間</SidebarGroupLabel>
          <SidebarMenu>
            {navigation
              .filter((item) => item.group === "工作空間")
              .map(({ href, label, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    tooltip={label}
                    render={<Link href={href} />}
                    isActive={pathname === href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpenMobile(false)}
                  >
                    <Icon />
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            {sidebarGroups.map((group) => (
              <NestedMenu key={group.label} group={group} />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="範本工作空間"
              render={<Link href="/settings" />}
            >
              <CircleCheck />
              <span>範本工作空間</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
function WorkspaceFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { isMobile, state } = useSidebar()
  const current = navigation.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  )
  const detail = pathname.startsWith("/states/")
    ? stateLabels[pathname.split("/")[2]]
    : undefined
  const crumbs = [
    ...(current && current.group !== "工作空間"
      ? [{ label: current.group, href: undefined }]
      : []),
    {
      label: current?.label ?? "找不到頁面",
      href: detail ? current?.href : undefined,
    },
    ...(detail ? [{ label: detail, href: undefined }] : []),
  ]
  return (
    <>
      <WorkspaceSidebar />
      <SidebarInset className="min-w-0 bg-muted/20">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4 md:px-8">
          <SidebarTrigger
            aria-label={
              isMobile
                ? "開啟導覽選單"
                : state === "collapsed"
                  ? "展開側邊欄"
                  : "收合側邊欄"
            }
          />
          <Separator
            orientation="vertical"
            className="mr-1 data-vertical:h-4 data-vertical:self-center"
          />
          <Breadcrumb aria-label="麵包屑" className="min-w-0 flex-1">
            <BreadcrumbList>
              <BreadcrumbItem className="hidden sm:inline-flex">
                <BreadcrumbLink render={<Link href="/dashboard" />}>
                  工作空間
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden sm:block" />
              {crumbs.map((crumb, index) => (
                <Fragment key={`${crumb.label}-${index}`}>
                  {index > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {crumb.href ? (
                      <BreadcrumbLink render={<Link href={crumb.href} />}>
                        {crumb.label}
                      </BreadcrumbLink>
                    ) : index === crumbs.length - 1 ? (
                      <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                    ) : (
                      <span>{crumb.label}</span>
                    )}
                  </BreadcrumbItem>
                </Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
          <ThemeSwitcher />
        </header>
        <div
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1600px] flex-1 p-4 outline-none md:p-8"
        >
          {children}
        </div>
        <footer className="mx-auto flex w-full max-w-[1600px] flex-wrap justify-between gap-2 px-4 py-6 text-xs text-muted-foreground md:px-8">
          <span>Admin Studio</span>
          <span>通用後臺範本</span>
        </footer>
      </SidebarInset>
    </>
  )
}
export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider className="motion-reduce:[&_*]:transition-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3"
      >
        跳至主要內容
      </a>
      <WorkspaceFrame>{children}</WorkspaceFrame>
    </SidebarProvider>
  )
}
