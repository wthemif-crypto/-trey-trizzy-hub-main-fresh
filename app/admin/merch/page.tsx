import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ShoppingBag, Plus, Package, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default async function MerchAdmin() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Merch</h2>
          <p className="text-muted-foreground">Manage your merchandise</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      {/* Coming Soon Card */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
            <ShoppingBag className="h-8 w-8 text-accent" />
          </div>
          <h3 className="mt-6 text-xl font-semibold">Merch Store Coming Soon</h3>
          <p className="mt-2 max-w-md text-muted-foreground">
            Your merchandise store is being set up. Once connected to Stripe, you'll be able to manage products, inventory, and orders from here.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="gap-2">
              <Package className="h-4 w-4" />
              Connect Stripe
            </Button>
            <Button asChild>
              <Link href="/merch" className="gap-2">
                Preview Store
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Features Preview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Products</CardTitle>
            <CardDescription>Manage your merchandise catalog</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Inventory</CardTitle>
            <CardDescription>Track stock and variants</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Orders</CardTitle>
            <CardDescription>View and fulfill orders</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
