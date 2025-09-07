"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Clock, Loader2, Plus, Trash2 } from "lucide-react"
import { useGetRushHoursQuery, useCreateRushHourMutation, useDeleteRushHourMutation } from "@/lib/api"
import toast from "react-hot-toast"

export default function RushHoursManagement() {
  const { data: rushHours, isLoading, refetch } = useGetRushHoursQuery()
  const [createRushHour] = useCreateRushHourMutation()
  const [deleteRushHour] = useDeleteRushHourMutation()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    weekDay: 1,
    from: "",
    to: "",
  })

  const weekDays = [
    { value: 1, label: "Monday" },
    { value: 2, label: "Tuesday" },
    { value: 3, label: "Wednesday" },
    { value: 4, label: "Thursday" },
    { value: 5, label: "Friday" },
    { value: 6, label: "Saturday" },
    { value: 0, label: "Sunday" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.from || !formData.to) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      await createRushHour(formData).unwrap()
      toast.success("Rush hour created successfully")
      setShowCreateForm(false)
      setFormData({ weekDay: 1, from: "", to: "" })
      refetch()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to create rush hour")
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteRushHour(id).unwrap()
      toast.success("Rush hour deleted successfully")
      refetch()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to delete rush hour")
    }
  }

  return (
    <Card className="shadow-lg border-gray-200">
      <CardHeader className="bg-yellow-50 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-yellow-900">
              <Clock className="w-5 h-5" />
              Rush Hours
            </CardTitle>
            <CardDescription className="text-yellow-700">Manage peak hour periods with special rates</CardDescription>
          </div>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            size="sm"
            className="bg-yellow-600 hover:bg-yellow-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Rush Hour
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {showCreateForm && (
          <div className="mb-6 p-4 border border-yellow-200 rounded-lg bg-yellow-50">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Day</label>
                  <select
                    value={formData.weekDay}
                    onChange={(e) => setFormData({ ...formData, weekDay: Number.parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  >
                    {weekDays.map((day) => (
                      <option key={day.value} value={day.value}>
                        {day.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">From</label>
                  <Input
                    type="time"
                    value={formData.from}
                    onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">To</label>
                  <Input
                    type="time"
                    value={formData.to}
                    onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                  Create Rush Hour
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
            <Loader2 className="w-6 h-6 animate-spin text-yellow-600" />
          </div>
        ) : rushHours && rushHours.length > 0 ? (
          <div className="space-y-3">
            {rushHours.map((rushHour) => (
              <div
                key={rushHour.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                    {weekDays.find((d) => d.value === rushHour.weekDay)?.label}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {rushHour.from} - {rushHour.to}
                  </span>
                </div>
                <Button
                  onClick={() => handleDelete(rushHour.id)}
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
            <Clock className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-gray-600 text-sm">No rush hours configured</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
