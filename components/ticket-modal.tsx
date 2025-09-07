"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { hideTicketModal } from "@/lib/slices/uiSlice"
import { QrCode, Printer } from "lucide-react"

export function TicketModal() {
  const dispatch = useAppDispatch()
  const { showTicketModal: isOpen, ticketData } = useAppSelector((state) => state.ui)

  const handlePrint = () => {
    window.print()
  }

  const handleClose = () => {
    dispatch(hideTicketModal())
  }

  if (!ticketData) return null

  const { ticket, gate, zone } = ticketData

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="w-5 h-5" />
            Parking Ticket
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 print:text-black">
          <div className="text-center border-2 border-dashed border-gray-300 p-4 rounded-lg print:border-black">
            <div className="text-2xl font-mono font-bold mb-2">{ticket.id}</div>
            <div className="text-sm text-gray-600 print:text-black">Ticket ID</div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-medium text-gray-900">Type</div>
              <div className="capitalize">{ticket.type}</div>
            </div>
            <div>
              <div className="font-medium text-gray-900">Gate</div>
              <div>{gate?.name}</div>
            </div>
            <div>
              <div className="font-medium text-gray-900">Zone</div>
              <div>{zone?.name}</div>
            </div>
            <div>
              <div className="font-medium text-gray-900">Check-in</div>
              <div>{new Date(ticket.checkinAt).toLocaleString()}</div>
            </div>
          </div>

          {ticket.subscriptionId && (
            <div className="bg-blue-50 p-3 rounded-lg print:bg-gray-100">
              <div className="text-sm font-medium">Subscription</div>
              <div className="text-sm text-gray-600">{ticket.subscriptionId}</div>
            </div>
          )}

          <div className="flex gap-2 print:hidden">
            <Button onClick={handlePrint} variant="outline" className="flex-1 bg-transparent">
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button onClick={handleClose} className="flex-1">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
