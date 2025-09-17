import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import PlanosPageClient from "./PlanosPageClient"

export const metadata: Metadata = {
  title: "Planos de Chatbot WhatsApp para Empresas | Preços a partir de R$399 | Atendimento WhatsApp IA",
  description:
    "Compare planos de chatbot WhatsApp com IA conversacional. Teste grátis 7 dias, sem taxa de setup. Automatize atendimento 24/7 a partir de R$399/mês.",
  keywords:
    "chatbot whatsapp, automação whatsapp, whatsapp business, atendimento automatizado, ia conversacional, chatbot para empresas, automação atendimento, whatsapp marketing, bot whatsapp preços, chatbot whatsapp brasil",
  openGraph: {
    title: "Planos de Chatbot WhatsApp para Empresas | Preços a partir de R$399",
    description:
      "Compare planos de chatbot WhatsApp com IA conversacional. Teste grátis 7 dias, sem taxa de setup. Automatize atendimento 24/7.",
    url: "https://atendimentowhatsapp.ia.br/planos",
  },
}

export default function PlanosPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PlanosPageClient />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
