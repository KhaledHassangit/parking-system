"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Calendar, Loader2, Plus, Trash2 } from "lucide-react"
import { useGetVacationsQuery, useCreateVacationMutation, useDeleteVacationMutation } from "@/lib/api"
import toast from "react-hot-toast"

export default function VacationsManagement() {
  const { data: vacations, isLoading, refetch } = useGetVacationsQuery()
  const [createVacation] = useCreateVacationMutation()
  const [deleteVacation] = useDeleteVacationMutation()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    from: "",
    to: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.from || !formData.to) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      await createVacation(formData).unwrap()
      toast.success("Vacation period created successfully")
      setShowCreateForm(false)
      setFormData({ name: "", from: "", to: "" })
      refetch()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to create vacation period")
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteVacation(id).unwrap()
      toast.success("Vacation period deleted successfully")
      refetch()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to delete vacation period")
    }
  }

  return (
    <Card className="shadow-lg border-gray-200">
      <CardHeader className="bg-indigo-50 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-indigo-900">
              <Calendar className="w-5 h-5" />
              Vacation Periods
            </CardTitle>
            <CardDescription className="text-indigo-700">
              Manage holiday periods and special rate schedules
            </CardDescription>
          </div>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            size="sm"
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Vacation
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {showCreateForm && (
          <div className="mb-6 p-4 border border-indigo-200 rounded-lg bg-indigo-50">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Vacation Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Christmas Holiday, Summer Break"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Start Date</label>
                  <Input
                    type="date"
                    value={formData.from}
                    onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">End Date</label>
                  <Input
                    type="date"
                    value={formData.to}
                    onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  Create Vacation Period
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
          </div>
        ) : vacations && vacations.length > 0 ? (
          <div className="space-y-3">
            {vacations.map((vacation) => (
              <div
                key={vacation.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                    {vacation.name}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {new Date(vacation.from).toLocaleDateString()} - {new Date(vacation.to).toLocaleDateString()}
                  </span>
                </div>
                <Button
                  onClick={() => handleDelete(vacation.id)}
                  size="sm"
                  variant="outline"
                  className="text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-gray-600 text-sm">No vacation periods configured</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
