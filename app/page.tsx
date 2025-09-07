import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Shield, Settings } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 pt-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Parking Reservation System</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage parking reservations with real-time availability, automated check-in/out, and comprehensive
            administration tools.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>Gate Access</CardTitle>
              <CardDescription>Check-in visitors and subscribers at parking gates</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/gate">
                <Button className="w-full">Access Gate System</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>Checkpoint</CardTitle>
              <CardDescription>Employee checkout system for fee calculation</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/checkpoint">
                <Button className="w-full bg-transparent" variant="outline">
                  Employee Checkout
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Settings className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>Admin Dashboard</CardTitle>
              <CardDescription>Manage system settings and view reports</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/admin">
                <Button className="w-full" variant="secondary">
                  Admin Panel
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">Real-time updates • Secure authentication • Comprehensive reporting</p>
        </div>
      </div>
    </div>
  )
}
