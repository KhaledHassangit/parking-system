"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, BarChart3, Settings, LogOut, Shield, Activity } from "lucide-react"
import { useAuth } from "@/lib/hooks/useAuth"
import { LoginForm } from "@/components/login-form"
import { Toaster } from "react-hot-toast"

export default function AdminDashboard() {
  const { isAuthenticated, user, logout } = useAuth()

  if (!isAuthenticated || user?.role !== "admin") {
    return <LoginForm requiredRole="admin" />
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                  <p className="text-gray-600 mt-1">
                    Welcome back, <span className="font-semibold text-purple-600">{user?.username}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                  <Activity className="w-3 h-3 mr-1" />
                  Administrator
                </Badge>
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

          {/* Dashboard Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-xl transition-all duration-300 group border-blue-200">
              <CardHeader className="text-center bg-blue-50 rounded-t-lg">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-blue-900">Employee Management</CardTitle>
                <CardDescription className="text-blue-700">
                  Create and manage employee accounts and permissions
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Link href="/admin/employees">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 h-12">
                    <Users className="w-4 h-4 mr-2" />
                    Manage Employees
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 group border-green-200">
              <CardHeader className="text-center bg-green-50 rounded-t-lg">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                  <BarChart3 className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-green-900">Parking Reports</CardTitle>
                <CardDescription className="text-green-700">
                  View real-time parking state and comprehensive analytics
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Link href="/admin/reports">
                  <Button className="w-full h-12 bg-green-600 hover:bg-green-700" variant="default">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Reports
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 group border-purple-200">
              <CardHeader className="text-center bg-purple-50 rounded-t-lg">
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
                  <Settings className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-purple-900">Control Panel</CardTitle>
                <CardDescription className="text-purple-700">
                  Manage zones, rates, and system configuration settings
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Link href="/admin/control">
                  <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700" variant="default">
                    <Settings className="w-4 h-4 mr-2" />
                    Control Panel
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 group border-orange-200">
              <CardHeader className="text-center bg-orange-50 rounded-t-lg">
                <div className="mx-auto w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors">
                  <Shield className="w-8 h-8 text-orange-600" />
                </div>
                <CardTitle className="text-orange-900">Subscriptions</CardTitle>
                <CardDescription className="text-orange-700">
                  Manage user subscriptions and parking privileges
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Link href="/admin/subscriptions">
                  <Button className="w-full h-12 bg-orange-600 hover:bg-orange-700" variant="default">
                    <Shield className="w-4 h-4 mr-2" />
                    Manage Subscriptions
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Overview</h2>
            <div className="grid md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-blue-700">Real-time monitoring active</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-green-700">WebSocket connected</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-purple-50 rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full" />
                <span className="text-purple-700">Admin privileges enabled</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg">
                <div className="w-2 h-2 bg-orange-500 rounded-full" />
                <span className="text-orange-700">System operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
