import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen">
      <Sidebar />
      <div className="pl-[280px]">
        <Header />
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
