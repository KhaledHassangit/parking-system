"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Wifi, WifiOff, Car, Users, Clock, DollarSign } from "lucide-react"
import { useGetZonesByGateQuery, useGetGatesQuery, useGetSubscriptionQuery, useCheckinMutation } from "@/lib/api"
import { useWebSocket } from "@/lib/websocket"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { showTicketModal } from "@/lib/slices/uiSlice"
import { TicketModal } from "@/components/ticket-modal"

export default function GatePage() {
  const params = useParams()
  const gateId = params.gateId as string
  const dispatch = useAppDispatch()

  const [activeTab, setActiveTab] = useState<"visitor" | "subscriber">("visitor")
  const [selectedZoneId, setSelectedZoneId] = useState<string>("")
  const [subscriptionId, setSubscriptionId] = useState("")
  const [error, setError] = useState("")

  const { data: gates } = useGetGatesQuery()
  const { data: zones, isLoading: zonesLoading, refetch: refetchZones } = useGetZonesByGateQuery(gateId)
  const { data: subscription, error: subscriptionError } = useGetSubscriptionQuery(subscriptionId, {
    skip: !subscriptionId || activeTab !== "subscriber",
  })

  const [checkin, { isLoading: checkinLoading }] = useCheckinMutation()

  const { isConnected } = useWebSocket(gateId)
  const wsConnected = useAppSelector((state) => state.ui.wsConnected)

  const currentGate = gates?.find((g) => g.id === gateId)
  const currentTime = new Date().toLocaleTimeString()

  useEffect(() => {
    if (wsConnected) {
      refetchZones()
    }
  }, [wsConnected, refetchZones])

  const handleZoneSelect = (zoneId: string) => {
    setSelectedZoneId(zoneId)
    setError("")
  }

  const handleCheckin = async () => {
    if (!selectedZoneId) {
      setError("Please select a zone")
      return
    }

    if (activeTab === "subscriber" && !subscriptionId) {
      setError("Please enter subscription ID")
      return
    }

    if (activeTab === "subscriber" && subscription && !subscription.active) {
      setError("Subscription is not active")
      return
    }

    try {
      const result = await checkin({
        gateId,
        zoneId: selectedZoneId,
        type: activeTab,
        ...(activeTab === "subscriber" && { subscriptionId }),
      }).unwrap()

      dispatch(
        showTicketModal({
          ticket: result.ticket,
          gate: currentGate,
          zone: zones?.find((z) => z.id === selectedZoneId),
        }),
      )

      // Reset form
      setSelectedZoneId("")
      setSubscriptionId("")
      setError("")
    } catch (err: any) {
      setError(err.data?.message || "Check-in failed")
    }
  }

  const isZoneAvailable = (zone: any) => {
    if (!zone.open) return false

    if (activeTab === "visitor") {
      return zone.availableForVisitors > 0
    } else {
      return zone.availableForSubscribers > 0 && subscription?.active
    }
  }

  if (zonesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{currentGate?.name || `Gate ${gateId}`}</h1>
              <p className="text-gray-600">{currentGate?.location}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {wsConnected ? (
                  <Wifi className="w-5 h-5 text-green-500" />
                ) : (
                  <WifiOff className="w-5 h-5 text-red-500" />
                )}
                <span className="text-sm text-gray-600">{wsConnected ? "Connected" : "Disconnected"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600">{currentTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Zone Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Available Zones</CardTitle>
                <CardDescription>Select a parking zone for check-in</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {zones?.map((zone) => (
                    <Card
                      key={zone.id}
                      className={`cursor-pointer transition-all ${
                        selectedZoneId === zone.id ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"
                      } ${!isZoneAvailable(zone) ? "opacity-50 cursor-not-allowed" : ""}`}
                      onClick={() => isZoneAvailable(zone) && handleZoneSelect(zone.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{zone.name}</CardTitle>
                          <Badge variant={zone.open ? "default" : "destructive"}>{zone.open ? "Open" : "Closed"}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Car className="w-4 h-4 text-gray-400" />
                            <span>Occupied: {zone.occupied}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span>Free: {zone.free}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-gray-400" />
                            <span>Rate: ${zone.rateNormal}/hr</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-xs">Reserved: {zone.reserved}</span>
                          </div>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span>Visitors: {zone.availableForVisitors}</span>
                          <span>Subscribers: {zone.availableForSubscribers}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Check-in Panel */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Check-in</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "visitor" | "subscriber")}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="visitor">Visitor</TabsTrigger>
                    <TabsTrigger value="subscriber">Subscriber</TabsTrigger>
                  </TabsList>

                  <TabsContent value="visitor" className="space-y-4">
                    <p className="text-sm text-gray-600">Select a zone and click Go to check in as a visitor.</p>
                  </TabsContent>

                  <TabsContent value="subscriber" className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Subscription ID</label>
                      <Input
                        value={subscriptionId}
                        onChange={(e) => setSubscriptionId(e.target.value)}
                        placeholder="Enter subscription ID"
                        className="mt-1"
                      />
                      {subscription && (
                        <div className="mt-2 p-2 bg-green-50 rounded text-sm">
                          <p className="font-medium">{subscription.userName}</p>
                          <p className="text-gray-600">Category: {subscription.category}</p>
                          <p className="text-gray-600">Status: {subscription.active ? "Active" : "Inactive"}</p>
                        </div>
                      )}
                      {subscriptionError && <p className="mt-1 text-sm text-red-600">Subscription not found</p>}
                    </div>
                  </TabsContent>
                </Tabs>

                {error && (
                  <Alert className="mt-4">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  onClick={handleCheckin}
                  disabled={!selectedZoneId || checkinLoading || (activeTab === "subscriber" && !subscription?.active)}
                  className="w-full mt-4"
                >
                  {checkinLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Go"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <TicketModal />
    </div>
  )
}
