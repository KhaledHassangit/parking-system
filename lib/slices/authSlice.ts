import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { User } from "../api"

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

const loadAuthFromStorage = (): AuthState => {
  if (typeof window !== "undefined") {
    try {
      const token = localStorage.getItem("parking_auth_token")
      const user = localStorage.getItem("parking_auth_user")
      if (token && user) {
        return {
          user: JSON.parse(user),
          token,
          isAuthenticated: true,
        }
      }
    } catch (error) {
      console.error("Failed to load auth from storage:", error)
    }
  }
  return {
    user: null,
    token: null,
    isAuthenticated: false,
  }
}

const initialState: AuthState = loadAuthFromStorage()

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.isAuthenticated = true

      if (typeof window !== "undefined") {
        localStorage.setItem("parking_auth_token", action.payload.token)
        localStorage.setItem("parking_auth_user", JSON.stringify(action.payload.user))
      }
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false

      if (typeof window !== "undefined") {
        localStorage.removeItem("parking_auth_token")
        localStorage.removeItem("parking_auth_user")
      }
    },
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer
