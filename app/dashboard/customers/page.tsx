import { DataTable } from "@/components/dashboard/data-table"

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Customers
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage and view all your customers
        </p>
      </div>

      <DataTable />
    </div>
  )
}
