"use client"

import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { logout, setCredentials } from "@/lib/slices/authSlice"
import { useLoginMutation } from "@/lib/api"
import { useState } from "react"

export function useAuth() {
  const { isAuthenticated, user, token } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  const [login, { isLoading }] = useLoginMutation()
  const [error, setError] = useState("")

  const handleLogin = async (username: string, password: string, requiredRole?: "admin" | "employee") => {
    if (!username || !password) {
      setError("Please enter both username and password")
      return false
    }

    try {
      const result = await login({ username, password }).unwrap()

      if (requiredRole && result.user.role !== requiredRole) {
        setError(`Access denied. ${requiredRole} role required.`)
        return false
      }

      dispatch(setCredentials(result))
      setError("")
      return true
    } catch (err: any) {
      setError(err.data?.message || "Login failed")
      return false
    }
  }

  const handleLogout = () => {
    dispatch(logout())
  }

  const isAdmin = user?.role === "admin"
  const isEmployee = user?.role === "employee"

  return {
    isAuthenticated,
    user,
    token,
    isAdmin,
    isEmployee,
    login: handleLogin,
    logout: handleLogout,
    isLoading,
    error,
    setError,
  }
}
