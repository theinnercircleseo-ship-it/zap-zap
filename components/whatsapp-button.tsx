"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Olá! Gostaria de conhecer mais sobre o WhatsApp IA e solicitar uma demonstração gratuita.",
    )
    const whatsappUrl = `https://wa.me/5511999999999?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-secondary hover:bg-secondary/90 shadow-lg"
      size="icon"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  )
}

export { WhatsAppButton }
export default WhatsAppButton
