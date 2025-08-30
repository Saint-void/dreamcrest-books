"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    // Replace with actual WhatsApp number
    const phoneNumber = "234XXXXXXXXXX" // Replace with actual number
    const message = "Hello! I'm interested in learning more about DreamCrest Books publishing services."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 animate-float"
      size="icon"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="sr-only">Contact us on WhatsApp</span>
    </Button>
  )
}
