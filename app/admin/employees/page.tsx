"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Loader2, User, Shield, UserCheck, AlertCircle } from "lucide-react"
import { useAppSelector } from "@/lib/hooks"
import { LoginForm } from "@/components/login-form"
import { useEmployeeManagement } from "@/lib/hooks/useEmployeeManagement"
import { Toaster } from "react-hot-toast"

export default function EmployeesPage() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth)
  const {
    users,
    isLoading,
    error,
    creating,
    showCreateForm,
    setShowCreateForm,
    formData,
    handleInputChange,
    handleCreateUser,
  } = useEmployeeManagement()

  if (!isAuthenticated || user?.role !== "admin") {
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
                  <h1 className="text-3xl font-bold text-gray-900">Employee Management</h1>
                  <p className="text-gray-600 mt-1">Create and manage system users and administrators</p>
                </div>
              </div>
              <Button onClick={() => setShowCreateForm(!showCreateForm)} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            </div>
          </div>

          {/* Create User Form */}
          {showCreateForm && (
            <Card className="mb-6 border-blue-200 shadow-lg">
              <CardHeader className="bg-blue-50 rounded-t-lg">
                <CardTitle className="text-blue-900">Create New User</CardTitle>
                <CardDescription className="text-blue-700">
                  Add a new employee or administrator to the parking system
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleCreateUser} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Username</label>
                      <Input
                        value={formData.username}
                        onChange={(e) => handleInputChange("username", e.target.value)}
                        placeholder="Enter unique username"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Password</label>
                      <Input
                        type="password"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        placeholder="Enter secure password"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Role</label>
                    <Select
                      value={formData.role}
                      onValueChange={(value: "admin" | "employee") => handleInputChange("role", value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="employee">
                          <div className="flex items-center gap-2">
                            <UserCheck className="w-4 h-4" />
                            Employee
                          </div>
                        </SelectItem>
                        <SelectItem value="admin">
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            Administrator
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="submit" disabled={creating} className="bg-blue-600 hover:bg-blue-700">
                      {creating ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Creating User...
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-2" />
                          Create User
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowCreateForm(false)}
                      className="hover:bg-gray-50"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Users List */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader className="bg-gray-50 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-gray-900">System Users</CardTitle>
                  <CardDescription className="text-gray-600">
                    All registered employees and administrators
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-sm">
                  {users?.length || 0} users
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
                    <p className="text-gray-600">Loading users...</p>
                  </div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <AlertCircle className="w-8 h-8 mx-auto mb-4 text-red-500" />
                    <p className="text-red-600 font-medium">Failed to load users</p>
                    <p className="text-gray-600 text-sm mt-1">Please check your connection and try again</p>
                  </div>
                </div>
              ) : users && users.length > 0 ? (
                <div className="space-y-3">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            user.role === "admin" ? "bg-purple-100" : "bg-blue-100"
                          }`}
                        >
                          {user.role === "admin" ? (
                            <Shield className="w-5 h-5 text-purple-600" />
                          ) : (
                            <User className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{user.username}</div>
                          <div className="text-sm text-gray-600">ID: {user.id}</div>
                        </div>
                      </div>
                      <Badge
                        variant={user.role === "admin" ? "default" : "secondary"}
                        className={user.role === "admin" ? "bg-purple-600" : ""}
                      >
                        {user.role === "admin" ? "Administrator" : "Employee"}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <User className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 font-medium">No users found</p>
                  <p className="text-gray-500 text-sm mt-1">Create your first employee or admin user</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
