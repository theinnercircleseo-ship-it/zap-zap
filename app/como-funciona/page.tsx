import Header from "@/components/header"
import Footer from "@/components/footer"
import { Navigation } from "@/components/navigation"
import WhatsAppButton from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  MessageSquare,
  Settings,
  Zap,
  BarChart3,
  CheckCircle,
  Smartphone,
  Bot,
  Users,
  Clock,
} from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Como Funciona - Atendimento WhatsApp IA | Passo a Passo Completo",
  description:
    "Descubra como nossa IA revoluciona seu atendimento no WhatsApp. Processo simples em 3 etapas: configuração, treinamento e ativação. Veja como funciona!",
  keywords: "como funciona IA WhatsApp, configurar chatbot WhatsApp, automatizar atendimento, passo a passo IA",
}

export default function ComoFuncionaPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="w-fit mx-auto">
              🔧 Processo Simples
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Como Funciona Nossa <span className="text-primary">IA no WhatsApp</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Em apenas 3 passos simples, você terá um atendente de IA funcionando 24/7 no seu WhatsApp, respondendo
              clientes e aumentando suas vendas automaticamente.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {/* Step 1 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <Badge variant="outline">Configuração Inicial</Badge>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">Conecte seu WhatsApp</h2>
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Conectamos nossa IA ao seu WhatsApp Business de forma segura. O processo leva apenas 5 minutos e não
                  interfere no seu número atual.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Conexão segura e criptografada</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Sem alteração no seu número</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Setup em 5 minutos</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Card className="border-0 shadow-2xl">
                  <CardContent className="p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Smartphone className="h-8 w-8 text-primary" />
                        <span className="font-semibold">WhatsApp Business</span>
                      </div>
                      <div className="h-px bg-border"></div>
                      <div className="flex items-center gap-3">
                        <Settings className="h-6 w-6 text-muted-foreground" />
                        <span className="text-muted-foreground">Configurações de API</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Bot className="h-6 w-6 text-primary" />
                        <span className="text-primary font-medium">IA Conectada ✓</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <Badge variant="outline">Treinamento da IA</Badge>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">Personalize as Respostas</h2>
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Nossa equipe treina a IA com informações sobre sua empresa, produtos e serviços. A IA aprende seu tom
                  de voz e estilo de atendimento.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Treinamento personalizado</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Tom de voz da sua marca</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Base de conhecimento completa</span>
                  </div>
                </div>
              </div>
              <div className="lg:order-1 relative">
                <Card className="border-0 shadow-2xl">
                  <CardContent className="p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Bot className="h-8 w-8 text-primary" />
                        <span className="font-semibold">Treinamento IA</span>
                      </div>
                      <div className="h-px bg-border"></div>
                      <div className="space-y-2">
                        <div className="bg-muted p-3 rounded-lg">
                          <span className="text-sm">📋 Informações da empresa</span>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <span className="text-sm">🛍️ Catálogo de produtos</span>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <span className="text-sm">💬 Tom de voz personalizado</span>
                        </div>
                        <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                          <span className="text-sm text-primary font-medium">✓ IA Treinada</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <Badge variant="outline">Ativação e Monitoramento</Badge>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">Comece a Atender Automaticamente</h2>
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Sua IA está pronta! Ela começará a atender seus clientes imediatamente, com relatórios em tempo real
                  para você acompanhar o desempenho.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Ativação imediata</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Relatórios em tempo real</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Suporte contínuo</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Card className="border-0 shadow-2xl">
                  <CardContent className="p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <BarChart3 className="h-8 w-8 text-primary" />
                        <span className="font-semibold">Dashboard de Controle</span>
                      </div>
                      <div className="h-px bg-border"></div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-primary">247</div>
                          <div className="text-xs text-muted-foreground">Mensagens hoje</div>
                        </div>
                        <div className="bg-primary/10 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-primary">98%</div>
                          <div className="text-xs text-muted-foreground">Satisfação</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-primary">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                        <span>IA Ativa - Atendendo agora</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">O que sua IA será capaz de fazer</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Funcionalidades avançadas para revolucionar seu atendimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-lg">Responder Perguntas</CardTitle>
                <CardDescription>
                  Responde dúvidas sobre produtos, preços, horários e políticas da empresa
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-lg">Qualificar Leads</CardTitle>
                <CardDescription>Identifica clientes interessados e coleta informações importantes</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-lg">Agendar Reuniões</CardTitle>
                <CardDescription>Agenda consultas, reuniões e visitas automaticamente</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-lg">Processar Pedidos</CardTitle>
                <CardDescription>Recebe pedidos, calcula valores e envia para processamento</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Pronto para começar?</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Configure sua IA em menos de 24 horas e comece a atender seus clientes automaticamente
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link href="https://wa.me/5581996279883?text=Olá! Gostaria de solicitar uma demonstração gratuita do WhatsApp IA">
                  Solicitar Demonstração Grátis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
                <Link href="/planos">Ver Planos e Preços</Link>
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
