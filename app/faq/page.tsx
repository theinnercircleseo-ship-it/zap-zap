import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowRight, MessageCircle, HelpCircle } from "lucide-react"
import Link from "next/link"
import Script from "next/script"
import Header from "@/components/header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FAQ - Perguntas Frequentes sobre Atendimento WhatsApp IA",
  description:
    "Tire suas dúvidas sobre nossos atendentes de IA para WhatsApp. Respostas sobre funcionamento, preços, segurança e implementação. Suporte completo!",
  keywords:
    "FAQ WhatsApp IA, dúvidas chatbot WhatsApp, perguntas atendimento automático, suporte IA WhatsApp, como funciona",
}

const faqCategories = [
  {
    title: "Funcionamento da IA",
    icon: ArrowRight,
    questions: [
      {
        question: "Como a IA aprende sobre minha empresa?",
        answer:
          "Nossa equipe treina a IA com informações específicas da sua empresa: produtos, serviços, políticas, tom de voz e procedimentos. O processo inclui análise do seu site, materiais de marketing e sessões de treinamento personalizadas para garantir que a IA represente fielmente sua marca.",
      },
      {
        question: "A IA consegue responder perguntas complexas?",
        answer:
          "Sim! Nossa IA utiliza tecnologia avançada de processamento de linguagem natural e pode lidar com consultas complexas, fazer conexões entre diferentes informações e até mesmo conduzir conversas de vendas completas. Para casos muito específicos, ela pode transferir para um atendente humano.",
      },
      {
        question: "Como a IA identifica quando transferir para um humano?",
        answer:
          "A IA é programada para reconhecer situações que requerem intervenção humana, como reclamações complexas, solicitações muito específicas ou quando o cliente expressa frustração. Você pode configurar os gatilhos de transferência conforme suas necessidades.",
      },
      {
        question: "A IA funciona 24 horas por dia?",
        answer:
          "Sim! Uma das principais vantagens é o atendimento 24/7. Sua IA nunca dorme, não tira férias e está sempre disponível para atender seus clientes, mesmo nos finais de semana e feriados.",
      },
    ],
  },
  {
    title: "Implementação e Setup",
    icon: MessageCircle,
    questions: [
      {
        question: "Quanto tempo leva para implementar a IA?",
        answer:
          "O processo completo leva entre 24 a 72 horas. Isso inclui a conexão com seu WhatsApp Business, treinamento personalizado da IA com informações da sua empresa e testes completos antes da ativação.",
      },
      {
        question: "Preciso mudar meu número do WhatsApp?",
        answer:
          "Não! A IA é integrada ao seu WhatsApp Business atual. Você mantém o mesmo número e todos os seus contatos existentes. A implementação é transparente para seus clientes.",
      },
      {
        question: "Posso personalizar as respostas da IA?",
        answer:
          "Absolutamente! Você pode personalizar completamente o tom de voz, estilo de comunicação, respostas específicas e até mesmo criar fluxos de conversa personalizados para diferentes tipos de clientes ou produtos.",
      },
      {
        question: "E se eu já uso outro sistema de atendimento?",
        answer:
          "Nossa IA pode ser integrada com a maioria dos sistemas existentes, incluindo CRMs, sistemas de vendas e plataformas de e-commerce. Fazemos a migração de forma suave sem perder histórico de conversas.",
      },
    ],
  },
  {
    title: "Segurança e Privacidade",
    icon: HelpCircle,
    questions: [
      {
        question: "Meus dados estão seguros?",
        answer:
          "Sim! Utilizamos criptografia de ponta a ponta e seguimos rigorosamente a LGPD. Todos os dados são armazenados em servidores seguros no Brasil e nunca são compartilhados com terceiros. Você mantém total controle sobre suas informações.",
      },
      {
        question: "A IA armazena conversas dos clientes?",
        answer:
          "As conversas são armazenadas de forma segura e criptografada apenas para fins de melhoria do serviço e relatórios. Você pode configurar o tempo de retenção dos dados e tem acesso completo a todas as informações.",
      },
      {
        question: "Como vocês garantem a conformidade com a LGPD?",
        answer:
          "Somos totalmente conformes com a LGPD. Temos políticas claras de privacidade, contratos de processamento de dados, e você mantém total controle sobre os dados dos seus clientes. Fornecemos relatórios de conformidade quando necessário.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="w-fit mx-auto">
              ❓ Perguntas Frequentes
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Tire suas <span className="text-primary">Dúvidas</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Encontre respostas para as perguntas mais comuns sobre nossos atendentes de IA para WhatsApp. Se não
              encontrar sua dúvida, entre em contato conosco.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {faqCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon
              return (
                <div key={categoryIndex} className="max-w-4xl mx-auto">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold">{category.title}</h2>
                  </div>

                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${categoryIndex}-${faqIndex}`}
                        className="border border-border rounded-lg px-6 bg-background shadow-sm"
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-6">
                          <span className="font-semibold text-lg">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ainda tem dúvidas?</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Nossa equipe de especialistas está pronta para esclarecer qualquer questão sobre nossa IA para WhatsApp
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/contato">
                  Falar com Especialista
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
                <Link href="/contato">Agendar Demonstração</Link>
              </Button>
            </div>

            <div className="pt-8 space-y-4">
              <p className="text-muted-foreground">Ou entre em contato diretamente:</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <span>WhatsApp: (11) 99999-9999</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📧</span>
                  <span>contato@atendimentowhatsapp.ia.br</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schema.org structured data for FAQ rich snippets */}
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqCategories.flatMap((category) =>
              category.questions.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            ),
          }),
        }}
      />

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
