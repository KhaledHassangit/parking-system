"use client"
import { useUpdateZoneOpenMutation, useGetParkingStateReportQuery } from "@/lib/api"
import toast from "react-hot-toast"

export function useZoneControl() {
  const { data: zones, isLoading, refetch } = useGetParkingStateReportQuery()
  const [updateZoneOpen, { isLoading: isUpdating }] = useUpdateZoneOpenMutation()

  const toggleZone = async (zoneId: string, open: boolean) => {
    try {
      await updateZoneOpen({ id: zoneId, open }).unwrap()
      toast.success(`Zone ${open ? "opened" : "closed"} successfully`)

      // Refetch data to ensure UI is updated
      refetch()
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to update zone")
    }
  }

  return {
    zones,
    isLoading,
    isUpdating,
    toggleZone,
  }
}
