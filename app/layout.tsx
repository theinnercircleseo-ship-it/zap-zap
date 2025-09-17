import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Atendimento WhatsApp IA - Automatize seu Atendimento com Inteligência Artificial",
  description:
    "Transforme seu atendimento no WhatsApp com nossa IA avançada. Atendentes virtuais 24/7, respostas instantâneas e aumento de conversões. Solicite uma demonstração gratuita!",
  keywords:
    "atendimento WhatsApp com IA, atendentes de IA no WhatsApp, automatizar atendimento WhatsApp, chatbot WhatsApp, IA conversacional",
  generator: "v0.app",
  icons: {
    icon: "/placeholder-logo.png",
    shortcut: "/placeholder-logo.png",
    apple: "/placeholder-logo.png",
  },
  openGraph: {
    title: "Atendimento WhatsApp IA - Automatize seu Atendimento",
    description:
      "Atendentes de IA para WhatsApp que funcionam 24/7. Aumente suas vendas e melhore a experiência do cliente.",
    type: "website",
    locale: "pt_BR",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
