import { AdminShell } from "@/components/layout/admin-shell"
export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminShell>{children}</AdminShell>
}
