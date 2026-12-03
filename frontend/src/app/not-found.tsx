import { AdminShell } from "@/components/layout/admin-shell"
import { StatusPage } from "@/components/shared/status-page"
export default function NotFound() {
  return (
    <AdminShell>
      <StatusPage code="404" />
    </AdminShell>
  )
}
