import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeSwitcher } from "@/components/layout/theme-switcher"
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col bg-muted/30">
      <header className="flex items-center justify-between gap-4 p-4 md:px-8">
        <Button
          variant="ghost"
          nativeButton={false}
          role="link"
          render={<Link href="/dashboard" />}
        >
          <ArrowLeft />
          返回工作空間
        </Button>
        <ThemeSwitcher />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 text-lg font-semibold"
        >
          <Image src="/icons/brand.svg" alt="" width={36} height={36} />
          Admin Studio
        </Link>
        {children}
      </main>
      <footer className="p-6 text-center text-xs text-muted-foreground">
        Admin Studio · 管理工作空間
      </footer>
    </div>
  )
}
