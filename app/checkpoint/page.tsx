"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Loader2, Scan, DollarSign, Clock, Car, LogOut, CheckCircle, AlertTriangle } from "lucide-react"
import { useCheckout } from "@/lib/hooks/useCheckout"
import { useAuth } from "@/lib/hooks/useAuth"
import { LoginForm } from "@/components/login-form"
import { Toaster } from "react-hot-toast"

export default function CheckpointPage() {
  const { isAuthenticated, user, logout } = useAuth()
  const {
    ticketId,
    setTicketId,
    checkoutData,
    subscription,
    isLoading,
    showConvertOption,
    handleLookup,
    handleConvertToVisitor,
    handleConfirmCheckout,
    setShowConvertOption,
  } = useCheckout()

  if (!isAuthenticated || user?.role !== "employee") {
    return <LoginForm requiredRole="employee" />
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout Checkpoint</h1>
                <p className="text-gray-600">
                  Welcome, <span className="font-semibold">{user?.username}</span> | Scan or enter ticket ID to process
                  checkout
                </p>
              </div>
              <Button
                onClick={logout}
                variant="outline"
                className="text-red-600 hover:bg-red-50 hover:text-red-700 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Ticket Input */}
            <Card className="shadow-lg border-gray-200">
              <CardHeader className="bg-green-50 rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-green-900">
                  <Scan className="w-5 h-5" />
                  Ticket Lookup
                </CardTitle>
                <CardDescription className="text-green-700">
                  Enter the ticket ID to calculate parking fees
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Ticket ID</label>
                  <Input
                    value={ticketId}
                    onChange={(e) => setTicketId(e.target.value)}
                    placeholder="Scan or paste ticket ID (e.g., t_025)"
                    className="border-gray-300 focus:border-green-500 text-lg"
                    onKeyPress={(e) => e.key === "Enter" && handleLookup()}
                  />
                </div>

                <Button
                  onClick={handleLookup}
                  disabled={isLoading || !ticketId.trim()}
                  className="w-full bg-green-600 hover:bg-green-700 h-12"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing Checkout...
                    </>
                  ) : (
                    <>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Calculate Amount
                    </>
                  )}
                </Button>

                {/* Quick Actions */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-3">Quick Actions:</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" onClick={() => setTicketId("t_025")} className="text-xs">
                      Sample Ticket
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setTicketId("")} className="text-xs">
                      Clear
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Checkout Details */}
            {checkoutData ? (
              <Card className="shadow-lg border-gray-200">
                <CardHeader className="bg-blue-50 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-blue-900">
                    <CheckCircle className="w-5 h-5" />
                    Checkout Summary
                  </CardTitle>
                  <CardDescription className="text-blue-700">
                    Review parking charges and complete checkout
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  {/* Duration and Amount */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Clock className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                      <div className="text-sm font-medium text-gray-700">Duration</div>
                      <div className="text-2xl font-bold text-gray-900">{checkoutData.durationHours.toFixed(1)}h</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <div className="text-sm font-medium text-green-700">Total Amount</div>
                      <div className="text-2xl font-bold text-green-600">${checkoutData.amount.toFixed(2)}</div>
                    </div>
                  </div>

                  {/* Rate Breakdown */}
                  <div>
                    <div className="font-semibold text-gray-900 mb-3">Rate Breakdown</div>
                    <div className="space-y-3">
                      {checkoutData.breakdown.map((segment: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Badge
                              variant={segment.rateMode === "special" ? "destructive" : "default"}
                              className={segment.rateMode === "special" ? "bg-orange-600" : "bg-blue-600"}
                            >
                              {segment.rateMode === "special" ? "Rush Hour" : "Normal"}
                            </Badge>
                            <span className="text-sm">
                              {segment.hours.toFixed(1)}h @ ${segment.rate}/hr
                            </span>
                          </div>
                          <div className="font-semibold text-lg">${segment.amount.toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Subscription Info */}
                  {subscription && (
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Car className="w-5 h-5 text-blue-600" />
                        <div className="font-semibold text-blue-900">Subscription Details</div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium">Subscriber:</span> {subscription.userName}
                        </div>
                        <div>
                          <span className="font-medium">Category:</span> {subscription.category}
                        </div>
                        <div className="font-medium mt-3 mb-2">Registered Vehicles:</div>
                        <div className="space-y-1 ml-2">
                          {subscription.cars.map((car, index) => (
                            <div key={index} className="flex items-center gap-2 p-2 bg-white rounded border">
                              <Car className="w-4 h-4 text-blue-600" />
                              <span className="font-mono text-sm">{car.plate}</span>
                              <span className="text-gray-600">
                                {car.brand} {car.model} ({car.color})
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-blue-200">
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle className="w-4 h-4 text-orange-500" />
                          <p className="text-sm font-medium text-blue-900">Vehicle Verification</p>
                        </div>
                        <p className="text-sm text-blue-700 mb-3">
                          Does the departing vehicle match one of the registered cars above?
                        </p>
                        <Button
                          onClick={() => setShowConvertOption(true)}
                          variant="outline"
                          size="sm"
                          className="text-orange-600 border-orange-200 hover:bg-orange-50"
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          No - Convert to Visitor Rate
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Convert Option */}
                  {showConvertOption && (
                    <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                        <div className="font-semibold text-orange-900">Convert to Visitor Rate</div>
                      </div>
                      <p className="text-sm text-orange-700 mb-4">
                        This will recalculate the charges using visitor rates instead of subscriber rates.
                      </p>
                      <div className="flex gap-3">
                        <Button
                          onClick={handleConvertToVisitor}
                          size="sm"
                          className="bg-orange-600 hover:bg-orange-700"
                        >
                          Convert to Visitor
                        </Button>
                        <Button onClick={() => setShowConvertOption(false)} size="sm" variant="outline">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Confirm Button */}
                  <Button
                    onClick={handleConfirmCheckout}
                    className="w-full h-12 bg-green-600 hover:bg-green-700 text-lg font-semibold"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Confirm Checkout - ${checkoutData.amount.toFixed(2)}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-lg border-gray-200">
                <CardContent className="p-12 text-center">
                  <Scan className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Process</h3>
                  <p className="text-gray-600">Enter a ticket ID to calculate parking charges and process checkout</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
