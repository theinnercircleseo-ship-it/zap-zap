"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Mail, Phone, MapPin, Clock, Send, CheckCircle, Calendar, Users, Zap } from "lucide-react"

export default function ContatoClientPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    empresa: "",
    interesse: "",
    mensagem: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Olá! Gostaria de solicitar uma demonstração gratuita dos atendentes de IA para WhatsApp. 

Meus dados:
Nome: ${formData.nome || "[Não informado]"}
Empresa: ${formData.empresa || "[Não informado]"}
Email: ${formData.email || "[Não informado]"}

Aguardo contato!`,
    )
    const whatsappUrl = `https://wa.me/5511999999999?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
              <div className="space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold text-balance">Mensagem Enviada com Sucesso!</h1>
                <p className="text-xl text-muted-foreground text-pretty">
                  Recebemos sua solicitação e nossa equipe entrará em contato em até 2 horas úteis para agendar sua
                  demonstração gratuita.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={handleWhatsAppClick}>
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Falar no WhatsApp Agora
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="/">Voltar ao Início</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <Footer />
        <WhatsAppButton />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="w-fit mx-auto">
              📞 Entre em Contato
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Solicite sua <span className="text-primary">Demonstração Gratuita</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Vamos mostrar como nossa IA pode revolucionar seu atendimento no WhatsApp. Agende uma demonstração
              personalizada e veja os resultados na prática.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>WhatsApp</CardTitle>
                <CardDescription>Resposta imediata via WhatsApp</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={handleWhatsAppClick}>
                  Falar Agora
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Telefone</CardTitle>
                <CardDescription>Ligue para nossa equipe</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-lg mb-4">(11) 99999-9999</p>
                <p className="text-sm text-muted-foreground">Seg-Sex: 9h às 18h</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>E-mail</CardTitle>
                <CardDescription>Envie sua mensagem por e-mail</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-sm mb-4">contato@atendimentowhatsapp.ia.br</p>
                <p className="text-sm text-muted-foreground">Resposta em até 2h</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Agende sua Demonstração</h2>
                <p className="text-muted-foreground text-pretty leading-relaxed">
                  Preencha o formulário ao lado e nossa equipe entrará em contato para agendar uma demonstração
                  personalizada da nossa IA para WhatsApp.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Demonstração Personalizada</h3>
                    <p className="text-sm text-muted-foreground">30 minutos focados no seu negócio</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Consultoria Gratuita</h3>
                    <p className="text-sm text-muted-foreground">Análise das suas necessidades</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Setup Imediato</h3>
                    <p className="text-sm text-muted-foreground">Implementação em até 24h</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">Horário de Atendimento</span>
                </div>
                <div className="space-y-1 text-sm">
                  <p>Segunda a Sexta: 9h às 18h</p>
                  <p>Sábado: 9h às 13h</p>
                  <p>WhatsApp: 24h (resposta automática)</p>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Formulário de Contato</CardTitle>
                <CardDescription>Preencha seus dados para agendarmos sua demonstração</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome *</Label>
                      <Input
                        id="nome"
                        value={formData.nome}
                        onChange={(e) => handleInputChange("nome", e.target.value)}
                        placeholder="Seu nome completo"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefone">Telefone *</Label>
                      <Input
                        id="telefone"
                        value={formData.telefone}
                        onChange={(e) => handleInputChange("telefone", e.target.value)}
                        placeholder="(11) 99999-9999"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="empresa">Empresa</Label>
                    <Input
                      id="empresa"
                      value={formData.empresa}
                      onChange={(e) => handleInputChange("empresa", e.target.value)}
                      placeholder="Nome da sua empresa"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interesse">Interesse Principal</Label>
                    <Select onValueChange={(value) => handleInputChange("interesse", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione seu interesse" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="demonstracao">Demonstração Gratuita</SelectItem>
                        <SelectItem value="plano-basico">Plano Básico</SelectItem>
                        <SelectItem value="plano-avancado">Plano Avançado</SelectItem>
                        <SelectItem value="plano-empresarial">Plano Empresarial</SelectItem>
                        <SelectItem value="integracao">Integração com Sistema Existente</SelectItem>
                        <SelectItem value="suporte">Suporte Técnico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensagem">Mensagem</Label>
                    <Textarea
                      id="mensagem"
                      value={formData.mensagem}
                      onChange={(e) => handleInputChange("mensagem", e.target.value)}
                      placeholder="Conte-nos mais sobre suas necessidades..."
                      rows={4}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button type="submit" className="flex-1" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Solicitar Demonstração
                        </>
                      )}
                    </Button>
                    <Button type="button" variant="outline" onClick={handleWhatsAppClick}>
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    Ao enviar este formulário, você concorda com nossa política de privacidade e aceita receber
                    comunicações sobre nossos serviços.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Nossa Localização</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Estamos localizados em São Paulo, mas atendemos todo o Brasil
              </p>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <MapPin className="h-6 w-6 text-primary" />
                      <div>
                        <h3 className="font-semibold">Endereço</h3>
                        <p className="text-muted-foreground">
                          Av. Paulista, 1000 - Sala 1001
                          <br />
                          Bela Vista, São Paulo - SP
                          <br />
                          CEP: 01310-100
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Clock className="h-6 w-6 text-primary" />
                      <div>
                        <h3 className="font-semibold">Horário de Funcionamento</h3>
                        <p className="text-muted-foreground">
                          Segunda a Sexta: 9h às 18h
                          <br />
                          Sábado: 9h às 13h
                          <br />
                          Domingo: Fechado
                        </p>
                      </div>
                    </div>

                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <p className="text-sm text-primary font-medium">
                        💡 Atendimento remoto disponível para todo o Brasil via WhatsApp, telefone e videoconferência.
                      </p>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-8 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <MapPin className="h-16 w-16 text-primary mx-auto" />
                      <h3 className="font-semibold">Mapa Interativo</h3>
                      <p className="text-sm text-muted-foreground">
                        Clique no botão abaixo para ver nossa localização no Google Maps
                      </p>
                      <Button variant="outline" asChild>
                        <a
                          href="https://maps.google.com/maps?q=Av.+Paulista,+1000,+São+Paulo"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ver no Google Maps
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
