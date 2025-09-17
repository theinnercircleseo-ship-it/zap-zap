import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Zap, Shield, CheckCircle, Star, ArrowRight, MessageSquare, Mic, Brain, BarChart3 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Phone Mockup */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit bg-green-100 text-green-800">
                  Revolucione seu Atendimento
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                  Atendimento WhatsApp com <span className="text-primary">Inteligência Artificial</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  Transforme seu atendimento no WhatsApp com nossa IA avançada. Atendimento 24/7, respostas instantâneas
                  e conversões otimizadas para seu negócio.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" asChild>
                  <Link href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma demonstração gratuita do WhatsApp IA">
                    Demonstração Grátis
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
                  <Link href="/como-funciona">Como Funciona</Link>
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Atendimento</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">95%</div>
                  <div className="text-sm text-muted-foreground">Satisfação</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">3x</div>
                  <div className="text-sm text-muted-foreground">Mais Vendas</div>
                </div>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="relative">
              <div className="relative z-10 max-w-sm mx-auto">
                {/* Phone Frame */}
                <div className="bg-black rounded-[3rem] p-2 shadow-2xl">
                  <div className="bg-white rounded-[2.5rem] overflow-hidden">
                    {/* WhatsApp Header */}
                    <div className="bg-green-600 text-white p-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-semibold text-sm">IA</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">Loja Virtual Premium</div>
                        <div className="text-green-100 text-sm">online</div>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="bg-gray-50 p-4 space-y-3 h-96 overflow-y-auto">
                      {/* Customer Message */}
                      <div className="flex justify-end">
                        <div className="bg-green-500 text-white rounded-lg p-3 max-w-xs">
                          <p className="text-white">Oi! Vocês têm o iPhone 15 Pro Max disponível?</p>
                          <span className="text-green-50 text-xs block mt-1">14:32</span>
                        </div>
                      </div>

                      {/* AI Response */}
                      <div className="flex justify-start">
                        <div className="bg-white rounded-lg p-3 max-w-xs border border-gray-200 shadow-sm">
                          <p className="text-gray-900">Olá! 😊 Sim, temos o iPhone 15 Pro Max em estoque!</p>
                          <p className="text-gray-900">Disponível nas cores:</p>
                          <p className="text-gray-900">• Titânio Natural - R$ 9.499</p>
                          <p className="text-gray-900">• Titânio Azul - R$ 9.499</p>
                          <p className="text-gray-900">• Titânio Branco - R$ 9.499</p>
                          <span className="text-gray-600 text-xs block mt-1">14:32</span>
                        </div>
                      </div>

                      {/* Customer Message */}
                      <div className="flex justify-end">
                        <div className="bg-green-500 text-white rounded-lg p-3 max-w-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-green-400 rounded flex items-center justify-center">
                              <span className="text-green-900 text-xs font-bold">▶</span>
                            </div>
                            <span className="text-white">Qual a forma de pagamento?</span>
                            <span className="text-green-50 text-xs font-bold">0:15</span>
                          </div>
                          <span className="text-green-50 text-xs block mt-1">14:33</span>
                        </div>
                      </div>

                      {/* AI Response */}
                      <div className="flex justify-start">
                        <div className="bg-white rounded-lg p-3 max-w-xs border border-gray-200 shadow-sm">
                          <p className="text-gray-900">Temos várias opções! 💳</p>
                          <p className="text-gray-900">• À vista: 5% desconto</p>
                          <p className="text-gray-900">• Cartão: até 12x sem juros</p>
                          <p className="text-gray-900">• PIX: entrega expressa</p>
                          <p className="text-gray-900">Posso reservar um para você? 📱</p>
                          <span className="text-gray-600 text-xs block mt-1">14:33</span>
                        </div>
                      </div>
                    </div>

                    {/* Input Area */}
                    <div className="bg-gray-100 p-3 flex items-center gap-2">
                      <div className="flex-1 bg-white rounded-full px-4 py-2 text-gray-500 text-sm">
                        Digite uma mensagem...
                      </div>
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              Veja nossa <span className="text-primary">IA em Ação</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Conversas reais mostrando como nossa IA generativa avançada atende seus clientes com naturalidade e
              eficiência
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <div className="space-y-6">
              <Card className="border-0 shadow-xl overflow-hidden">
                <CardContent className="p-0">
                  <Image
                    src="/whatsapp-conversation-1.jpg"
                    alt="Conversa WhatsApp - Atendimento para eventos e ativação de marca"
                    width={600}
                    height={800}
                    className="w-full h-auto object-contain"
                  />
                </CardContent>
              </Card>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-green-700">IA Generativa Avançada</span>
                </div>
                <p className="text-gray-700 font-medium">
                  Nossa IA não usa árvores de decisão antigas. Ela gera respostas contextuais e personalizadas em tempo
                  real, aprendendo continuamente com cada interação para oferecer um atendimento cada vez mais
                  eficiente.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="border-0 shadow-xl overflow-hidden">
                <CardContent className="p-0">
                  <Image
                    src="/whatsapp-conversation-2.jpg"
                    alt="Conversa WhatsApp - Consultoria especializada para eventos"
                    width={600}
                    height={800}
                    className="w-full h-auto object-contain"
                  />
                </CardContent>
              </Card>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-blue-700">Processa Áudios Automaticamente</span>
                </div>
                <p className="text-gray-700 font-medium">
                  Veja como nossa IA processa mensagens de áudio automaticamente, transcrevendo e respondendo de forma
                  inteligente. Seus clientes podem falar naturalmente e receber respostas precisas.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">IA Generativa 24/7</CardTitle>
                <CardDescription className="text-base">
                  Nossa IA generativa nunca dorme e aprende continuamente com cada interação. Não é um chatbot burro - é
                  inteligência artificial de verdade.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/70 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Treinamento Específico</CardTitle>
                <CardDescription className="text-base">
                  Treinamos a IA com SUA linguagem, SEUS produtos, SUAS objeções. Ela fala como seu melhor vendedor e
                  conhece cada detalhe do seu negócio.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Fazemos TUDO</CardTitle>
                <CardDescription className="text-base">
                  Você não precisa fazer nada técnico. Configuramos, treinamos, testamos e entregamos funcionando. Você
                  só precisa ver as vendas aumentarem.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mic className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Processamento de Áudio</CardTitle>
                <CardDescription className="text-base">
                  Nossa IA processa mensagens de áudio automaticamente, respondendo como se fosse um humano. Tecnologia
                  de ponta que seus concorrentes não têm.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Technology Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="w-fit mx-auto">
              🧠 Tecnologia Avançada
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              IA <span className="text-primary">Generativa</span>, não árvores de decisão ultrapassadas
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Nossa inteligência artificial aprende continuamente com suas conversas, terminologias específicas do seu
              negócio, scripts de vendas e como lidar com objeções. É uma IA que evolui com você.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Aprendizado Contínuo</CardTitle>
                <CardDescription className="text-sm">
                  A IA aprende suas terminologias específicas e se adapta ao seu negócio automaticamente
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-lg">Scripts de Vendas</CardTitle>
                <CardDescription className="text-sm">
                  Treina com seus melhores scripts de vendas para replicar suas técnicas de conversão
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Tratamento de Objeções</CardTitle>
                <CardDescription className="text-sm">
                  Aprende a lidar com objeções comuns e desenvolve respostas persuasivas personalizadas
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mic className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-lg">Processamento de Áudio</CardTitle>
                <CardDescription className="text-sm">
                  Transcreve e responde mensagens de áudio automaticamente, mantendo a naturalidade
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section - Improved Layout */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              Nossa <span className="text-primary">Tecnologia Avançada</span> em Ação
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Descubra como nossa IA revoluciona o atendimento no WhatsApp com recursos únicos e tecnologia de ponta.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>IA Generativa 24/7</CardTitle>
                <CardDescription>
                  Nossa IA generativa nunca dorme e aprende continuamente com cada interação. Não é um chatbot burro - é
                  inteligência artificial de verdade.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Treinamento Específico</CardTitle>
                <CardDescription>
                  Treinamos a IA com SUA linguagem, SEUS produtos, SUAS objeções. Ela fala como seu melhor vendedor e
                  conhece cada detalhe do seu negócio.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Implementação Completa</CardTitle>
                <CardDescription>
                  Você não precisa fazer nada técnico. Configuramos, treinamos, testamos e entregamos funcionando. Você
                  só precisa ver as vendas aumentarem.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Processamento de Áudio</CardTitle>
                <CardDescription>
                  Nossa IA processa mensagens de áudio automaticamente, respondendo como se fosse um humano. Tecnologia
                  de ponta que seus concorrentes não têm.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                🎯
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">100%</h3>
              <p className="text-lg font-semibold text-primary mb-2">Fazemos Tudo</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Configuração completa, treinamento da IA e implementação. Você não precisa se preocupar com nada
                técnico.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary to-secondary/70 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                🤖
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">IA</h3>
              <p className="text-lg font-semibold text-secondary mb-2">Generativa Avançada</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Tecnologia de ponta que aprende, evolui e responde como um humano especialista em vendas.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                🏢
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">SEU</h3>
              <p className="text-lg font-semibold text-primary mb-2">Negócio, Sua IA</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Personalizada com seus produtos, linguagem e processos. Uma IA única para seu negócio específico.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              Por que escolher nossos <span className="text-primary">Atendentes de IA</span>?
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Nossa solução de IA para WhatsApp oferece benefícios únicos que transformam completamente a experiência do
              seu cliente e os resultados do seu negócio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <CardTitle>IA Generativa 24/7</CardTitle>
                <CardDescription>
                  Nossa IA generativa nunca dorme e aprende continuamente com cada interação. Não é um chatbot burro - é
                  inteligência artificial de verdade.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <CardTitle>Treinamento Específico</CardTitle>
                <CardDescription>
                  Treinamos a IA com SUA linguagem, SEUS produtos, SUAS objeções. Ela fala como seu melhor vendedor e
                  conhece cada detalhe do seu negócio.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-4">
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
                <CardTitle>Processamento de Áudio</CardTitle>
                <CardDescription>
                  Nossa IA processa mensagens de áudio automaticamente, respondendo como se fosse um humano. Tecnologia
                  de ponta que seus concorrentes não têm.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              <span className="text-primary">IA Generativa</span> vs Chatbots Ultrapassados
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Veja por que nossa IA generativa destrói qualquer chatbot tradicional baseado em árvores de decisão.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-center text-primary text-2xl">Nossa IA Generativa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>IA Generativa que entende contexto e nuances</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>Treinada especificamente para SEU negócio</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>Processa áudios automaticamente</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>Aprende suas terminologias e scripts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>Lida com objeções como vendedor experiente</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>Conversas naturais e contextuais</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span>NÓS FAZEMOS TUDO - você só vê resultados</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-muted">
              <CardHeader>
                <CardTitle className="text-center text-muted-foreground text-2xl">Chatbots Tradicionais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Baseados em árvores de decisão ultrapassadas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Respostas genéricas e robóticas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Não processam áudios</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Você precisa configurar tudo</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Não entendem objeções complexas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Conversas limitadas e frustrantes</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center">
                    <div className="h-2 w-2 bg-destructive rounded-full"></div>
                  </div>
                  <span className="text-muted-foreground">Trabalho técnico complexo para você</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              O que nossos <span className="text-primary">clientes dizem</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Empresas de todos os tamanhos já transformaram seu atendimento com nossa solução de IA.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4">
                  "Aumentamos nossas vendas em 300% após implementar o WhatsApp IA. O atendimento 24/7 fez toda a
                  diferença para capturar leads que chegavam fora do horário comercial."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">MC</span>
                  </div>
                  <div>
                    <div className="font-semibold">Maria Clara</div>
                    <div className="text-sm text-muted-foreground">CEO, Loja Fashion</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4">
                  "A qualidade do atendimento melhorou drasticamente. Nossos clientes elogiam a rapidez e precisão das
                  respostas. É como ter o melhor atendente trabalhando 24h."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-secondary">RS</span>
                  </div>
                  <div>
                    <div className="font-semibold">Roberto Silva</div>
                    <div className="text-sm text-muted-foreground">Diretor, TechSolutions</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4">
                  "Reduzimos custos de atendimento em 70% e aumentamos a satisfação dos clientes. O ROI foi
                  impressionante já no primeiro mês de uso."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">AF</span>
                  </div>
                  <div>
                    <div className="font-semibold">Ana Ferreira</div>
                    <div className="text-sm text-muted-foreground">Gerente, Clínica Saúde+</div>
                  </div>
                </div>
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
              Pronto para revolucionar seu atendimento no WhatsApp?
            </h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Junte-se a centenas de empresas que já transformaram seus resultados com nossa IA. Fazemos tudo e
              treinamos a IA especificamente para seu negócio. Comece sua demonstração gratuita agora mesmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma demonstração gratuita do WhatsApp IA">
                  Solicitar Demonstração Grátis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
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
