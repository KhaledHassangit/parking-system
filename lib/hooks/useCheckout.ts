"use client"

import { useState } from "react"
import { useCheckoutMutation, useGetSubscriptionQuery } from "@/lib/api"
import toast from "react-hot-toast"

export function useCheckout() {
  const [ticketId, setTicketId] = useState("")
  const [checkoutData, setCheckoutData] = useState<any>(null)
  const [showConvertOption, setShowConvertOption] = useState(false)

  const [checkout, { isLoading }] = useCheckoutMutation()

  // Get subscription data if ticket is subscriber-related
  const subscriptionId = checkoutData?.ticket?.subscriptionId
  const { data: subscription } = useGetSubscriptionQuery(subscriptionId!, {
    skip: !subscriptionId,
  })

  const handleLookup = async () => {
    if (!ticketId.trim()) {
      toast.error("Please enter a ticket ID")
      return
    }

    try {
      const result = await checkout({ ticketId }).unwrap()
      setCheckoutData(result)
      setShowConvertOption(false)
      toast.success("Checkout calculated successfully")
    } catch (err: any) {
      toast.error(err.data?.message || "Checkout failed")
      setCheckoutData(null)
    }
  }

  const handleConvertToVisitor = async () => {
    try {
      const result = await checkout({
        ticketId,
        forceConvertToVisitor: true,
      }).unwrap()
      setCheckoutData(result)
      setShowConvertOption(false)
      toast.success("Converted to visitor rate successfully")
    } catch (err: any) {
      toast.error(err.data?.message || "Conversion failed")
    }
  }

  const handleConfirmCheckout = () => {
    // Reset form after successful checkout
    setTicketId("")
    setCheckoutData(null)
    setShowConvertOption(false)
    toast.success("Checkout completed successfully")
  }

  return {
    ticketId,
    setTicketId,
    checkoutData,
    showConvertOption,
    setShowConvertOption,
    subscription,
    isLoading,
    handleLookup,
    handleConvertToVisitor,
    handleConfirmCheckout,
  }
}
