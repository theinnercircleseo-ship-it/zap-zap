import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ContatoClientPage from "./ContatoClientPage"
import WhatsAppButton from "@/components/whatsapp-button"

export const metadata: Metadata = {
  title: "Contato - Fale Conosco | WhatsApp IA - Atendimento Especializado",
  description:
    "Entre em contato conosco para implementar atendimento WhatsApp com IA no seu negócio. Consultoria gratuita, demonstração personalizada e suporte especializado.",
  keywords:
    "contato WhatsApp IA, suporte chatbot WhatsApp, consultoria IA atendimento, demonstração WhatsApp automático, falar com especialista IA",
  openGraph: {
    title: "Contato - Fale Conosco | WhatsApp IA",
    description:
      "Entre em contato conosco para implementar atendimento WhatsApp com IA no seu negócio. Consultoria gratuita e demonstração personalizada.",
    url: "https://atendimentowhatsapp.ia.br/contato",
  },
}

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ContatoClientPage />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
