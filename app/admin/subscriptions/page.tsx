"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, Shield, LogOut, Car, Calendar, User, Plus } from "lucide-react"
import { useGetSubscriptionsQuery, useCreateSubscriptionMutation, useGetCategoriesQuery } from "@/lib/api"
import { useAuth } from "@/lib/hooks/useAuth"
import { LoginForm } from "@/components/login-form"
import { Toaster } from "react-hot-toast"
import toast from "react-hot-toast"

export default function SubscriptionsPage() {
  const { isAuthenticated, isAdmin, logout } = useAuth()
  const { data: subscriptions, isLoading, refetch } = useGetSubscriptionsQuery()
  const { data: categories } = useGetCategoriesQuery()
  const [createSubscription] = useCreateSubscriptionMutation()
  const [showCreateForm, setShowCreateForm] = useState(false)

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
                  <h1 className="text-3xl font-bold text-gray-900">Subscription Management</h1>
                  <p className="text-gray-600 mt-1">Manage user subscriptions and parking privileges</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setShowCreateForm(!showCreateForm)}
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Subscription
                </Button>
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
          </div>

          {/* Create Form */}
          {showCreateForm && (
            <CreateSubscriptionForm
              categories={categories || []}
              onSuccess={() => {
                setShowCreateForm(false)
                refetch()
              }}
              onCancel={() => setShowCreateForm(false)}
            />
          )}

          {/* Subscriptions List */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader className="bg-orange-50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-orange-900">
                <Shield className="w-5 h-5" />
                Active Subscriptions
              </CardTitle>
              <CardDescription className="text-orange-700">View and manage all user subscriptions</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-orange-600" />
                    <p className="text-gray-600">Loading subscriptions...</p>
                  </div>
                </div>
              ) : subscriptions && subscriptions.length > 0 ? (
                <div className="grid gap-4">
                  {subscriptions.map((subscription) => (
                    <div
                      key={subscription.id}
                      className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            <User className="w-6 h-6 text-orange-600" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <h3 className="font-semibold text-gray-900">{subscription.userName}</h3>
                              <Badge
                                variant={subscription.active ? "default" : "destructive"}
                                className={subscription.active ? "bg-green-600" : ""}
                              >
                                {subscription.active ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                            <div className="text-sm text-gray-600">
                              <div className="flex items-center gap-2 mb-1">
                                <Shield className="w-4 h-4" />
                                Category: {subscription.category}
                              </div>
                              <div className="flex items-center gap-2 mb-1">
                                <Calendar className="w-4 h-4" />
                                Valid: {new Date(subscription.startsAt).toLocaleDateString()} -{" "}
                                {new Date(subscription.expiresAt).toLocaleDateString()}
                              </div>
                              {subscription.cars.length > 0 && (
                                <div className="flex items-center gap-2">
                                  <Car className="w-4 h-4" />
                                  Cars:{" "}
                                  {subscription.cars
                                    .map((car) => `${car.plate} (${car.brand} ${car.model})`)
                                    .join(", ")}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">ID: {subscription.id}</div>
                          {subscription.currentCheckins.length > 0 && (
                            <Badge variant="outline" className="mt-2">
                              {subscription.currentCheckins.length} Active Check-ins
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Shield className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 font-medium">No subscriptions found</p>
                  <p className="text-gray-500 text-sm mt-1">Create your first subscription to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

function CreateSubscriptionForm({
  categories,
  onSuccess,
  onCancel,
}: {
  categories: any[]
  onSuccess: () => void
  onCancel: () => void
}) {
  const [createSubscription] = useCreateSubscriptionMutation()
  const [formData, setFormData] = useState({
    userName: "",
    category: "",
    plate: "",
    brand: "",
    model: "",
    color: "",
    startsAt: "",
    expiresAt: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.userName || !formData.category || !formData.plate) {
      toast.error("Please fill in all required fields")
      return
    }

    setIsSubmitting(true)
    try {
      await createSubscription({
        userName: formData.userName,
        category: formData.category,
        cars: [
          {
            plate: formData.plate,
            brand: formData.brand,
            model: formData.model,
            color: formData.color,
          },
        ],
        startsAt: formData.startsAt,
        expiresAt: formData.expiresAt,
      }).unwrap()

      toast.success("Subscription created successfully")
      onSuccess()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to create subscription")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="shadow-lg border-orange-200 mb-6">
      <CardHeader className="bg-orange-50 rounded-t-lg">
        <CardTitle className="text-orange-900">Create New Subscription</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">User Name *</label>
              <Input
                value={formData.userName}
                onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                placeholder="Enter user name"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">License Plate *</label>
              <Input
                value={formData.plate}
                onChange={(e) => setFormData({ ...formData, plate: e.target.value })}
                placeholder="ABC-123"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Car Brand</label>
              <Input
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                placeholder="Toyota"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Car Model</label>
              <Input
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                placeholder="Corolla"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Car Color</label>
              <Input
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                placeholder="White"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Date</label>
              <Input
                type="date"
                value={formData.startsAt}
                onChange={(e) => setFormData({ ...formData, startsAt: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Date</label>
              <Input
                type="date"
                value={formData.expiresAt}
                onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-orange-600 hover:bg-orange-700" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Subscription"
              )}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
