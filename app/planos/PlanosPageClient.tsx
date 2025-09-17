"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, X, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export default function PlanosPageClient() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Connect",
      subtitle: "Chatbot WhatsApp Básico",
      monthlyPrice: 399,
      annualPrice: 319,
      description: "Ideal para pequenos negócios iniciando automação WhatsApp Business",
      features: [
        "Até 3.000 mensagens automatizadas/mês",
        "1 número WhatsApp Business integrado",
        "IA Conversacional para atendimento",
        "Atendimento automatizado 24/7",
        "Relatórios básicos",
        "Suporte por chat",
        "Integração básica com sistemas",
        "Treinamento da IA básico",
        "Templates de mensagens prontos",
        "Configuração de horário comercial",
      ],
      notIncluded: ["Controle humano", "Scripts personalizados", "WhatsApp Marketing", "Sales Booster"],
      popular: false,
      cta: "Teste Grátis por 7 Dias - Connect",
      color: "border-border",
      icon: "🚀",
    },
    {
      name: "Commerce",
      subtitle: "Chatbot WhatsApp Avançado",
      monthlyPrice: 649,
      annualPrice: 519,
      description: "Perfeito para empresas em crescimento que precisam de automação avançada",
      features: [
        "Até 5.000 mensagens automatizadas/mês",
        "3 números WhatsApp Business",
        "IA Conversacional Avançada",
        "Atendimento 24/7 inteligente",
        "Controle e supervisão humana",
        "Scripts totalmente customizados",
        "WhatsApp Marketing profissional",
        "Relatórios avançados de conversão",
        "Suporte prioritário",
        "Integração completa com CRM",
        "Múltiplos fluxos conversacionais",
        "Transferência inteligente para atendentes",
        "Analytics detalhado de performance",
        "Backup automático de conversas",
        "Sales Booster avançado",
        "API personalizada",
        "Gerente de conta dedicado",
      ],
      notIncluded: [],
      popular: true,
      cta: "Teste Grátis por 7 Dias - Commerce",
      color: "border-primary",
      icon: "🏆",
    },
    {
      name: "Multi",
      subtitle: "Chatbot WhatsApp Enterprise",
      monthlyPrice: 1299,
      annualPrice: 1039,
      description: "Solução enterprise completa para grandes empresas com demandas específicas",
      features: [
        "Mensagens ilimitadas (sem limite mensal)",
        "Números WhatsApp ilimitados",
        "IA Ultra-avançada com machine learning",
        "Atendimento 24/7/365 garantido",
        "Controle total humano/IA",
        "Scripts 100% personalizados",
        "WhatsApp Marketing enterprise",
        "Sales Booster profissional",
        "Relatórios personalizados sob demanda",
        "Suporte VIP com SLA garantido",
        "Integrações ilimitadas (ERP, CRM, etc.)",
        "API totalmente personalizada",
        "Gerente de conta exclusivo",
        "SLA de uptime garantido",
        "Customizações especiais",
        "Consultoria estratégica incluída",
        "Sistema multi-agentes",
        "Webhooks avançados",
      ],
      notIncluded: [],
      popular: false,
      cta: "Assine Agora - Multi Enterprise",
      color: "border-secondary",
      icon: "💼",
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge variant="secondary" className="w-fit mx-auto">
              Preços de Chatbot WhatsApp Business
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Planos de Chatbot WhatsApp que <span className="text-primary">Crescem</span> com sua Empresa
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Escolha o melhor plano de <strong>automação WhatsApp</strong> para seu negócio. Todos incluem{" "}
              <strong>teste grátis de 7 dias</strong>, sem compromisso e <strong>sem taxa de setup</strong>. Cancele
              quando quiser.
            </p>

            <div className="flex items-center justify-center gap-4 mt-8">
              <span className={`text-sm ${!isAnnual ? "font-semibold" : "text-muted-foreground"}`}>💰 Mensal</span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAnnual ? "bg-primary" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAnnual ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span className={`text-sm ${isAnnual ? "font-semibold" : "text-muted-foreground"}`}>
                🔥 Anual (20% OFF)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => {
              const currentPrice = isAnnual ? plan.annualPrice : plan.monthlyPrice
              const totalAnnual = plan.annualPrice * 12

              return (
                <Card
                  key={plan.name}
                  className={`relative ${plan.color} ${
                    plan.popular ? "border-2 shadow-xl scale-105" : "border shadow-lg"
                  } hover:shadow-xl transition-all duration-300`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground px-4 py-1">
                        <Star className="w-4 h-4 mr-1" />
                        MAIS POPULAR
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-8">
                    <div className="text-4xl mb-2">{plan.icon}</div>
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <p className="text-sm text-muted-foreground font-medium">{plan.subtitle}</p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">R$ {currentPrice}</span>
                      <span className="text-muted-foreground">{isAnnual ? "/mês (pago anualmente)" : "/mês"}</span>
                      {isAnnual && (
                        <div className="text-sm text-muted-foreground mt-1">
                          Total anual: R$ {totalAnnual.toLocaleString("pt-BR")}
                        </div>
                      )}
                    </div>
                    <CardDescription className="mt-4 text-base">{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-secondary">✅ Recursos Inclusos:</h4>
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3">
                          <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                      {plan.notIncluded.length > 0 && (
                        <>
                          <h4 className="font-semibold text-sm text-muted-foreground mt-4">❌ Não Incluído:</h4>
                          {plan.notIncluded.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-start gap-3 opacity-50">
                              <X className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </>
                      )}
                    </div>

                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-primary hover:bg-primary/90"
                          : plan.name === "Multi"
                            ? "bg-secondary hover:bg-secondary/90"
                            : ""
                      }`}
                      size="lg"
                      asChild
                    >
                      <Link
                        href={
                          plan.name === "Multi"
                            ? "https://wa.me/5581996279883?text=Olá! Gostaria de um orçamento personalizado para o plano Multi Enterprise"
                            : `https://wa.me/5581996279883?text=Olá! Gostaria de começar o teste grátis do plano ${plan.name} do WhatsApp IA`
                        }
                      >
                        {plan.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      {plan.name === "Multi" ? "*Implementação completa em 48h" : "*Sem cartão • Cancele quando quiser"}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Implementation Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              🤖 Implementação <span className="text-primary">100% Completa</span> de IA para WhatsApp Business
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-4xl mx-auto">
              <strong>Não vendemos apenas software</strong> - implementamos a{" "}
              <strong>solução completa de chatbot WhatsApp</strong>. Nossa equipe especializada treina a IA
              especificamente para seu negócio, configura todos os fluxos conversacionais e garante funcionamento
              perfeito desde o primeiro dia.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">🔧 Implementação Técnica Completa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Configuramos tudo: <strong>integração WhatsApp Business API</strong>, treinamento da IA com dados do
                  seu negócio, criação de fluxos personalizados e <strong>testes completos de automação</strong>.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">🧠 Treinamento de IA Especializado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Nossa <strong>IA conversacional</strong> aprende sobre seus produtos, serviços, políticas e tom de
                  voz. Cada resposta é personalizada para refletir a <strong>identidade da sua marca</strong> no
                  WhatsApp.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              📊 Comparativo Completo de <span className="text-primary">Recursos</span> - Chatbot WhatsApp
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-background rounded-lg shadow-lg">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-6 font-semibold">Recursos</th>
                  <th className="text-center p-6 font-semibold">Connect</th>
                  <th className="text-center p-6 font-semibold bg-primary/5">
                    Commerce
                    <Badge variant="secondary" className="ml-2 text-xs">
                      Popular
                    </Badge>
                  </th>
                  <th className="text-center p-6 font-semibold">Multi</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-6 font-medium">Mensagens/mês</td>
                  <td className="text-center p-6">3.000</td>
                  <td className="text-center p-6 bg-primary/5">5.000</td>
                  <td className="text-center p-6">Ilimitadas</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">Números WhatsApp</td>
                  <td className="text-center p-6">1</td>
                  <td className="text-center p-6 bg-primary/5">3</td>
                  <td className="text-center p-6">Ilimitados</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">IA Conversacional</td>
                  <td className="text-center p-6">✓</td>
                  <td className="text-center p-6 bg-primary/5">✓ Avançada</td>
                  <td className="text-center p-6">✓ Ultra-avançada</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">Atendimento 24/7</td>
                  <td className="text-center p-6">✓</td>
                  <td className="text-center p-6 bg-primary/5">✓</td>
                  <td className="text-center p-6">✓ Enterprise</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">Controle humano</td>
                  <td className="text-center p-6">-</td>
                  <td className="text-center p-6 bg-primary/5">✓</td>
                  <td className="text-center p-6">✓ Total</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">Scripts personalizados</td>
                  <td className="text-center p-6">-</td>
                  <td className="text-center p-6 bg-primary/5">✓</td>
                  <td className="text-center p-6">✓ Avançado</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">WhatsApp Marketing</td>
                  <td className="text-center p-6">-</td>
                  <td className="text-center p-6 bg-primary/5">✓ Pro</td>
                  <td className="text-center p-6">✓ Enterprise</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">Sales Booster</td>
                  <td className="text-center p-6">-</td>
                  <td className="text-center p-6 bg-primary/5">✓</td>
                  <td className="text-center p-6">✓ Profissional</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 font-medium">API Personalizada</td>
                  <td className="text-center p-6">-</td>
                  <td className="text-center p-6 bg-primary/5">✓</td>
                  <td className="text-center p-6">✓ Completa</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Relatórios</td>
                  <td className="text-center p-6">Básicos</td>
                  <td className="text-center p-6 bg-primary/5">Avançados</td>
                  <td className="text-center p-6">Personalizados</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Gerente de Conta</td>
                  <td className="text-center p-6">-</td>
                  <td className="text-center p-6 bg-primary/5">✓</td>
                  <td className="text-center p-6">✓ Exclusivo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              ❓ Perguntas Frequentes sobre <span className="text-primary">Preços de Chatbot WhatsApp</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Posso trocar de plano de automação WhatsApp a qualquer momento?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sim! Faça upgrade ou downgrade do seu <strong>plano de chatbot WhatsApp</strong> quando quiser.
                  Mudanças entram em vigor no próximo ciclo, sem multas de cancelamento.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">O que acontece se exceder o limite de mensagens do chatbot?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Enviamos alertas próximo ao limite. Se exceder, cobramos{" "}
                  <strong>R$ 0,15 por mensagem adicional</strong> nos planos Connect e Commerce. No Multi, mensagens são{" "}
                  <strong>ilimitadas</strong>.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Existe taxa de setup para implementação do chatbot?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  <strong>Não! Zero taxas de setup</strong>. Você paga apenas a mensalidade escolhida, com{" "}
                  <strong>7 dias de teste grátis</strong> para experimentar nossa automação WhatsApp.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Como funciona o teste grátis do chatbot WhatsApp?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  <strong>Teste grátis de 7 dias</strong> inclui todos os recursos do plano escolhido.{" "}
                  <strong>Não pedimos cartão de crédito</strong> para começar. Após o período, você decide se quer
                  continuar com a automação.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Vocês oferecem desconto anual para chatbot WhatsApp?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sim! <strong>20% de desconto</strong> para pagamentos anuais em todos os planos de{" "}
                  <strong>automação WhatsApp</strong>. Os preços acima já mostram valores com desconto aplicado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              Comece seu teste grátis de chatbot WhatsApp hoje mesmo
            </h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Não perca mais vendas por falta de atendimento automatizado. Teste nossa IA por 7 dias gratuitamente e
              veja a diferença nos seus resultados de automação WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link href="https://wa.me/5581996279883?text=Olá! Gostaria de começar meu teste grátis de 7 dias do WhatsApp IA">
                  Começar Teste Grátis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="https://wa.me/5581996279883?text=Olá! Gostaria de falar com um especialista sobre os planos de chatbot WhatsApp">
                  💬 Falar com Vendas - Orçamento Personalizado
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
