"use client"

import { useEffect, useRef } from "react"
import { useAppDispatch } from "./hooks"
import { setWsConnected } from "./slices/uiSlice"
import { parkingApi } from "./api"
import { WebSocketMessage } from "@/types/types"


export function useWebSocket(gateId?: string) {
  const dispatch = useAppDispatch()
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const connect = () => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return

    try {
      wsRef.current = new WebSocket("ws://localhost:3000/api/v1/ws")

      wsRef.current.onopen = () => {
        console.log("[v0] WebSocket connected")
        dispatch(setWsConnected(true))

        if (gateId) {
          wsRef.current?.send(
            JSON.stringify({
              type: "subscribe",
              payload: { gateId },
            }),
          )
        }
      }

      wsRef.current.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data)
          console.log("[v0] WebSocket message received:", message)

          if (message.type === "zone-update") {
            // Invalidate zone cache to trigger refetch
            dispatch(parkingApi.util.invalidateTags(["Zone"]))
          } else if (message.type === "admin-update") {
            // Invalidate relevant caches based on admin action
            dispatch(parkingApi.util.invalidateTags(["Zone", "Category"]))
          }
        } catch (error) {
          console.error("[v0] Error parsing WebSocket message:", error)
        }
      }

      wsRef.current.onclose = () => {
        console.log("[v0] WebSocket disconnected")
        dispatch(setWsConnected(false))

        // Attempt to reconnect after 3 seconds
        reconnectTimeoutRef.current = setTimeout(() => {
          connect()
        }, 3000)
      }

      wsRef.current.onerror = (error) => {
        console.error("[v0] WebSocket error:", error)
        dispatch(setWsConnected(false))
      }
    } catch (error) {
      console.error("[v0] Error creating WebSocket connection:", error)
      dispatch(setWsConnected(false))
    }
  }

  useEffect(() => {
    connect()

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
      }
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [gateId])

  return {
    isConnected: wsRef.current?.readyState === WebSocket.OPEN,
    send: (message: any) => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify(message))
      }
    },
  }
}
