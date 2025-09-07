"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Loader2, Car, Users } from "lucide-react"
import { useGetGatesQuery, useGetZonesByGateQuery } from "@/lib/api"

export default function GateSelectionPage() {
  const { data: gates, isLoading } = useGetGatesQuery()
  const [selectedGateId, setSelectedGateId] = useState<string>("")

  const { data: zones } = useGetZonesByGateQuery(selectedGateId, {
    skip: !selectedGateId,
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Select Gate</h1>
              <p className="text-gray-600">Choose a parking gate to access the check-in system</p>
            </div>
          </div>
        </div>

        {/* Gate Selection Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gates?.map((gate) => (
            <Card
              key={gate.id}
              className="hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onMouseEnter={() => setSelectedGateId(gate.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <Car className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{gate.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin className="w-3 h-3" />
                        {gate.location}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {gate.zoneIds.length} zones
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <CardDescription className="text-sm">Access parking zones through this gate entrance</CardDescription>

                {/* Zone Preview */}
                {selectedGateId === gate.id && zones && (
                  <div className="space-y-2 p-3 bg-gray-50 rounded-lg">
                    <div className="text-xs font-medium text-gray-700 mb-2">Available Zones:</div>
                    <div className="grid grid-cols-2 gap-2">
                      {zones.slice(0, 4).map((zone) => (
                        <div key={zone.id} className="flex items-center gap-2 text-xs">
                          <div className={`w-2 h-2 rounded-full ${zone.open ? "bg-green-500" : "bg-red-500"}`} />
                          <span className="truncate">{zone.name}</span>
                        </div>
                      ))}
                      {zones.length > 4 && (
                        <div className="text-xs text-gray-500 col-span-2">+{zones.length - 4} more zones</div>
                      )}
                    </div>
                  </div>
                )}

                <Link href={`/gate/${gate.id}`} className="block">
                  <Button className="w-full group-hover:bg-blue-600 transition-colors">
                    <Users className="w-4 h-4 mr-2" />
                    Access Gate
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Gate System Features</h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              Real-time zone availability
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              Visitor and subscriber check-in
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              Automated fee calculation
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
