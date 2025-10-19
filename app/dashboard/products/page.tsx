import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Products
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage your products and inventory
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>
            Product management features coming soon
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This page is designed for product management. In a production environment,
            you would see your product catalog, inventory management, and sales analytics here.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
