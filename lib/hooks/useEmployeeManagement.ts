"use client"

import type React from "react"

import { useState } from "react"
import { useGetUsersQuery, useCreateUserMutation } from "@/lib/api"
import toast from "react-hot-toast"

export function useEmployeeManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "employee" as "admin" | "employee",
  })

  const { data: users, isLoading, error } = useGetUsersQuery()
  const [createUser, { isLoading: creating }] = useCreateUserMutation()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setFormData({ username: "", password: "", role: "employee" })
    setShowCreateForm(false)
  }

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.username || !formData.password) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      await createUser(formData).unwrap()
      toast.success(`${formData.role === "admin" ? "Admin" : "Employee"} created successfully`)
      resetForm()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to create user")
    }
  }

  return {
    users,
    isLoading,
    error,
    creating,
    showCreateForm,
    setShowCreateForm,
    formData,
    handleInputChange,
    handleCreateUser,
    resetForm,
  }
}
