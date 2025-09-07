"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, Car, Users, Clock } from "lucide-react"
import { useGetParkingStateReportQuery } from "@/lib/api"
import { useAppSelector } from "@/lib/hooks"
import { LoginForm } from "@/components/login-form"

export default function ReportsPage() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth)
  const { data: zones, isLoading, refetch } = useGetParkingStateReportQuery()

  if (!isAuthenticated || user?.role !== "admin") {
    return <LoginForm requiredRole="admin" />
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Parking State Report</h1>
                <p className="text-gray-600">Real-time overview of all parking zones</p>
              </div>
            </div>
            <Button onClick={() => refetch()} variant="outline">
              <Clock className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zones?.map((zone) => (
              <Card key={zone.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{zone.name}</CardTitle>
                    <Badge variant={zone.open ? "default" : "destructive"}>{zone.open ? "Open" : "Closed"}</Badge>
                  </div>
                  <CardDescription>Category: {zone.categoryId}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{zone.totalSlots}</div>
                      <div className="text-sm text-blue-700">Total Slots</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{zone.occupied}</div>
                      <div className="text-sm text-red-700">Occupied</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{zone.free}</div>
                      <div className="text-sm text-green-700">Free</div>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">{zone.reserved}</div>
                      <div className="text-sm text-yellow-700">Reserved</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1">
                        <Car className="w-4 h-4 text-gray-400" />
                        Available for Visitors:
                      </span>
                      <span className="font-medium">{zone.availableForVisitors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-gray-400" />
                        Available for Subscribers:
                      </span>
                      <span className="font-medium">{zone.availableForSubscribers}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t">
                    <div className="flex justify-between text-sm">
                      <span>Normal Rate:</span>
                      <span className="font-medium">${zone.rateNormal}/hr</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Special Rate:</span>
                      <span className="font-medium">${zone.rateSpecial}/hr</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
