"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, Settings, DollarSign, LogOut, Power, PowerOff } from "lucide-react"
import { useGetCategoriesQuery, useUpdateCategoryMutation } from "@/lib/api"
import { useAuth } from "@/lib/hooks/useAuth"
import { useZoneControl } from "@/lib/hooks/useZoneControl"
import { LoginForm } from "@/components/login-form"
import { Toaster } from "react-hot-toast"
import toast from "react-hot-toast"
import RushHoursManagement from "@/components/rush-hours-management"
import VacationsManagement from "@/components/vacations-management"

export default function ControlPanelPage() {
  const { isAuthenticated, isAdmin, logout } = useAuth()
  const { zones, isLoading: zonesLoading, toggleZone } = useZoneControl()
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery()
  const [updateCategory] = useUpdateCategoryMutation()
  const handleRateUpdate = async (categoryId: string, rateNormal: number, rateSpecial: number) => {
    try {
      await updateCategory({
        id: categoryId,
        rateNormal,
        rateSpecial,
      }).unwrap()
      toast.success("Rates updated successfully")
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to update rates")
    }
  }

  if (!isAuthenticated || !isAdmin) {
    return <LoginForm requiredRole="admin" />
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/admin">
                  <Button variant="outline" size="sm" className="hover:bg-gray-50 bg-transparent">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Admin
                  </Button>
                </Link>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Control Panel</h1>
                  <p className="text-gray-600 mt-1">Manage zones, rates, and system settings</p>
                </div>
              </div>
              <Button
                onClick={logout}
                variant="outline"
                className="text-red-600 hover:bg-red-50 hover:text-red-700 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Zone Controls */}
            <Card className="shadow-lg border-gray-200">
              <CardHeader className="bg-blue-50 rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <Settings className="w-5 h-5" />
                  Zone Controls
                </CardTitle>
                <CardDescription className="text-blue-700">Open or close parking zones in real-time</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {zonesLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
                      <p className="text-gray-600">Loading zones...</p>
                    </div>
                  </div>
                ) : zones && zones.length > 0 ? (
                  <div className="space-y-4">
                    {zones.map((zone) => (
                      <div
                        key={zone.zoneId}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${zone.open ? "bg-green-500" : "bg-red-500"}`} />
                          <div>
                            <div className="font-semibold text-gray-900">{zone.name}</div>
                            <div className="text-sm text-gray-600">
                              {zone.occupied}/{zone.totalSlots} occupied • {zone.free} free slots
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={zone.open ? "default" : "destructive"}
                            className={zone.open ? "bg-green-600" : ""}
                          >
                            {zone.open ? (
                              <>
                                <Power className="w-3 h-3 mr-1" />
                                Open
                              </>
                            ) : (
                              <>
                                <PowerOff className="w-3 h-3 mr-1" />
                                Closed
                              </>
                            )}
                          </Badge>
                          <Switch
                            checked={zone.open}
                            onCheckedChange={(checked) => toggleZone(zone?.zoneId, checked)}
                            className="data-[state=checked]:bg-green-600"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Settings className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 font-medium">No zones available</p>
                    <p className="text-gray-500 text-sm mt-1">Check your system configuration</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Rate Management */}
            <Card className="shadow-lg border-gray-200">
              <CardHeader className="bg-green-50 rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-green-900">
                  <DollarSign className="w-5 h-5" />
                  Rate Management
                </CardTitle>
                <CardDescription className="text-green-700">Update parking category rates</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {categoriesLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-green-600" />
                      <p className="text-gray-600">Loading categories...</p>
                    </div>
                  </div>
                ) : categories && categories.length > 0 ? (
                  <div className="space-y-4">
                    {categories.map((category) => (
                      <CategoryRateForm key={category.id} category={category} onUpdate={handleRateUpdate} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 font-medium">No categories available</p>
                    <p className="text-gray-500 text-sm mt-1">Check your system configuration</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Rush Hours and Vacations Management */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            {/* Rush Hours Management */}
            <RushHoursManagement />

            {/* Vacations Management */}
            <VacationsManagement />
          </div>
        </div>
      </div>
    </>
  )
}

function CategoryRateForm({
  category,
  onUpdate,
}: {
  category: any
  onUpdate: (id: string, normal: number, special: number) => void
}) {
  const [normalRate, setNormalRate] = useState(category.rateNormal.toString())
  const [specialRate, setSpecialRate] = useState(category.rateSpecial.toString())
  const [isUpdating, setIsUpdating] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const normal = Number.parseFloat(normalRate)
    const special = Number.parseFloat(specialRate)

    if (isNaN(normal) || isNaN(special) || normal < 0 || special < 0) {
      toast.error("Please enter valid positive numbers")
      return
    }

    setIsUpdating(true)
    try {
      await onUpdate(category.id, normal, special)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
          <DollarSign className="w-4 h-4 text-green-600" />
        </div>
        <div className="font-semibold text-gray-900">{category.name}</div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Normal Rate ($/hr)</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={normalRate}
              onChange={(e) => setNormalRate(e.target.value)}
              className="border-gray-300 focus:border-green-500"
              placeholder="0.00"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Special Rate ($/hr)</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={specialRate}
              onChange={(e) => setSpecialRate(e.target.value)}
              className="border-gray-300 focus:border-green-500"
              placeholder="0.00"
            />
          </div>
        </div>
        <Button type="submit" size="sm" className="w-full bg-green-600 hover:bg-green-700" disabled={isUpdating}>
          {isUpdating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Updating...
            </>
          ) : (
            "Update Rates"
          )}
        </Button>
      </form>
    </div>
  )
}
