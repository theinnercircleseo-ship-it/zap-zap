import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, User, Share2, BookOpen, MessageCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import Script from "next/script"
import { notFound } from "next/navigation"

const blogPosts = {
  "como-automatizar-atendimento-whatsapp-2024": {
    id: "como-automatizar-atendimento-whatsapp-2024",
    title: "Como Automatizar seu Atendimento no WhatsApp em 2024: Guia Completo",
    excerpt:
      "Descubra as melhores práticas para implementar automação no WhatsApp Business e aumentar suas vendas em até 300%.",
    content: `
      <h2>Por que Automatizar o Atendimento no WhatsApp?</h2>
      <p>O WhatsApp se tornou o canal de comunicação preferido dos brasileiros, com mais de 120 milhões de usuários ativos. Para empresas, isso representa uma oportunidade única de se conectar com clientes onde eles já estão.</p>
      
      <p>A automação do atendimento no WhatsApp não é apenas uma tendência - é uma necessidade para empresas que querem:</p>
      <ul>
        <li>Atender clientes 24 horas por dia, 7 dias por semana</li>
        <li>Reduzir custos operacionais em até 70%</li>
        <li>Aumentar a taxa de conversão em até 300%</li>
        <li>Melhorar a experiência do cliente com respostas instantâneas</li>
      </ul>

      <h2>Passo 1: Configurando o WhatsApp Business API</h2>
      <p>O primeiro passo para automatizar seu atendimento é migrar do WhatsApp Business comum para o WhatsApp Business API. Esta versão permite integrações avançadas e automação completa.</p>
      
      <p>Principais benefícios do WhatsApp Business API:</p>
      <ul>
        <li>Múltiplos usuários podem gerenciar a mesma conta</li>
        <li>Integração com sistemas CRM e ERP</li>
        <li>Automação completa de mensagens</li>
        <li>Relatórios detalhados de performance</li>
      </ul>

      <h2>Passo 2: Implementando Inteligência Artificial</h2>
      <p>A verdadeira revolução acontece quando você implementa IA conversacional no seu atendimento. Diferente dos chatbots tradicionais baseados em regras, a IA consegue:</p>
      
      <ul>
        <li>Entender o contexto das conversas</li>
        <li>Responder perguntas complexas</li>
        <li>Aprender com cada interação</li>
        <li>Manter conversas naturais e humanizadas</li>
      </ul>

      <h2>Passo 3: Integrando com Seus Sistemas</h2>
      <p>Para maximizar os resultados, sua automação deve estar conectada com:</p>
      <ul>
        <li><strong>CRM:</strong> Para qualificar e nutrir leads automaticamente</li>
        <li><strong>E-commerce:</strong> Para processar pedidos e pagamentos</li>
        <li><strong>ERP:</strong> Para consultar estoque e status de pedidos</li>
        <li><strong>Calendário:</strong> Para agendamentos automáticos</li>
      </ul>

      <h2>Métricas Importantes para Acompanhar</h2>
      <p>Para garantir o sucesso da sua automação, monitore estas métricas:</p>
      <ul>
        <li><strong>Taxa de Resolução:</strong> Quantos atendimentos são resolvidos pela IA</li>
        <li><strong>Tempo de Resposta:</strong> Velocidade das respostas automáticas</li>
        <li><strong>Satisfação do Cliente:</strong> NPS e feedback dos usuários</li>
        <li><strong>Taxa de Conversão:</strong> Quantas conversas viram vendas</li>
      </ul>

      <h2>Conclusão</h2>
      <p>A automação do atendimento no WhatsApp é uma estratégia poderosa que pode transformar completamente os resultados do seu negócio. Com as ferramentas certas e uma implementação bem planejada, você pode oferecer um atendimento excepcional 24/7 enquanto reduz custos e aumenta vendas.</p>
      
      <p>Lembre-se: o sucesso da automação está nos detalhes. Invista tempo no treinamento da IA, na integração com seus sistemas e no monitoramento contínuo dos resultados.</p>
    `,
    category: "Automação",
    author: "Equipe WhatsApp IA",
    date: "2024-01-15",
    readTime: "8 min",
    image: "/blog-automation-whatsapp-guide-2024.jpg",
    tags: ["automação", "whatsapp business", "ia conversacional", "atendimento"],
  },
  "como-ia-revoluciona-atendimento-whatsapp": {
    id: "como-ia-revoluciona-atendimento-whatsapp",
    title: "Como a IA está Revolucionando o Atendimento ao Cliente no WhatsApp",
    excerpt:
      "A inteligência artificial está transformando completamente a forma como as empresas interagem com seus clientes no WhatsApp.",
    content: `
      <p>A inteligência artificial está transformando completamente a forma como as empresas interagem com seus clientes no WhatsApp. Com o crescimento exponencial do uso do WhatsApp Business, empresas de todos os tamanhos estão descobrindo como a IA pode automatizar e melhorar significativamente seu atendimento ao cliente.</p>

      <h2>O Cenário Atual do Atendimento no WhatsApp</h2>
      <p>Hoje, mais de 2 bilhões de pessoas usam o WhatsApp mensalmente, e o WhatsApp Business já conta com mais de 200 milhões de usuários ativos. Isso representa uma oportunidade única para empresas se conectarem diretamente com seus clientes de forma pessoal e eficiente.</p>

      <h2>Como a IA Está Mudando o Jogo</h2>
      <p>A implementação de chatbots inteligentes no WhatsApp permite que as empresas:</p>
      <ul>
        <li>Respondam instantaneamente a perguntas frequentes</li>
        <li>Qualifiquem leads automaticamente</li>
        <li>Processem pedidos 24/7</li>
        <li>Transfiram conversas complexas para atendentes humanos</li>
        <li>Personalizem a experiência do cliente</li>
      </ul>

      <h2>Resultados Comprovados</h2>
      <p>Empresas que implementaram IA em seu atendimento no WhatsApp relatam:</p>
      <ul>
        <li>Aumento de 300% nas conversões</li>
        <li>Redução de 80% no tempo de resposta</li>
        <li>Economia de 60% nos custos de atendimento</li>
        <li>Melhoria de 95% na satisfação do cliente</li>
      </ul>

      <h2>O Futuro é Agora</h2>
      <p>A IA conversacional não é mais uma tecnologia do futuro - é uma realidade que está transformando negócios hoje. Empresas que não adotarem essas tecnologias correm o risco de ficar para trás em um mercado cada vez mais competitivo.</p>

      <p>Se você ainda não implementou IA em seu atendimento no WhatsApp, este é o momento ideal para começar. A tecnologia está madura, acessível e os resultados são comprovados.</p>
    `,
    category: "Inteligência Artificial",
    author: "Maria Silva",
    date: "2024-01-15",
    readTime: "8 min",
    image: "/blog-ai-revolution-whatsapp-customer-service.jpg",
    tags: ["inteligência artificial", "whatsapp", "atendimento", "automação"],
  },
  "estrategias-conversao-whatsapp-business": {
    id: "estrategias-conversao-whatsapp-business",
    title: "10 Estratégias Comprovadas para Aumentar Conversões no WhatsApp",
    excerpt:
      "Descubra as melhores estratégias para aumentar suas conversões usando WhatsApp Business e transformar conversas em vendas.",
    content: `
      <p>O WhatsApp Business se tornou uma das ferramentas mais poderosas para vendas e atendimento ao cliente. Neste artigo, vamos compartilhar 10 estratégias comprovadas que podem aumentar significativamente suas conversões.</p>

      <h2>1. Resposta Rápida é Fundamental</h2>
      <p>Clientes esperam respostas rápidas no WhatsApp. Estudos mostram que 90% dos clientes esperam uma resposta em até 10 minutos. Implemente respostas automáticas para garantir que ninguém fique esperando.</p>

      <h2>2. Personalize Suas Mensagens</h2>
      <p>Use o nome do cliente e informações relevantes para criar uma experiência personalizada. Mensagens personalizadas têm 26% mais chances de serem abertas e geram 6x mais conversões.</p>

      <h2>3. Use Mídia Visual</h2>
      <p>Imagens, vídeos e áudios são processados 60.000 vezes mais rápido que texto. Use mídia visual para explicar produtos, demonstrar funcionalidades e criar conexão emocional.</p>

      <h2>4. Implemente um Funil de Vendas</h2>
      <p>Crie um fluxo estruturado que guie o cliente desde o primeiro contato até a compra. Cada etapa deve ter um objetivo claro e uma chamada para ação específica.</p>

      <h2>5. Ofereça Suporte Proativo</h2>
      <p>Não espere o cliente ter problemas. Envie mensagens proativas com dicas, atualizações de pedidos e ofertas relevantes baseadas no histórico de compras.</p>

      <h2>Conclusão</h2>
      <p>Implementar essas estratégias pode transformar seu WhatsApp Business em uma máquina de vendas. Comece com uma ou duas estratégias e vá expandindo gradualmente.</p>
    `,
    category: "Estratégias de Conversão",
    author: "João Santos",
    date: "2024-01-12",
    readTime: "6 min",
    image: "/blog-whatsapp-conversion-strategies-increase-sales.jpg",
    tags: ["conversão", "whatsapp business", "marketing", "vendas"],
  },
  "ia-conversacional-vs-chatbot-tradicional": {
    id: "ia-conversacional-vs-chatbot-tradicional",
    title: "IA Conversacional vs Chatbot Tradicional: Qual a Diferença?",
    excerpt:
      "Entenda as principais diferenças entre IA conversacional e chatbots tradicionais e qual escolher para seu negócio.",
    content: `
      <h2>Introdução</h2>
      <p>Com o avanço da tecnologia, muitas empresas estão adotando soluções automatizadas para melhorar o atendimento ao cliente. Mas existe uma diferença fundamental entre IA conversacional e chatbots tradicionais que pode impactar drasticamente os resultados do seu negócio.</p>

      <h2>Chatbots Tradicionais: Limitações Evidentes</h2>
      <p>Os chatbots tradicionais funcionam baseados em árvores de decisão e regras pré-programadas. Suas principais características são:</p>
      <ul>
        <li>Respostas limitadas a cenários pré-definidos</li>
        <li>Incapacidade de entender contexto</li>
        <li>Frustração do usuário com respostas robóticas</li>
        <li>Necessidade constante de programação manual</li>
      </ul>

      <h2>IA Conversacional: A Revolução</h2>
      <p>A IA conversacional utiliza processamento de linguagem natural e machine learning para:</p>
      <ul>
        <li>Entender o contexto e intenção do usuário</li>
        <li>Gerar respostas naturais e personalizadas</li>
        <li>Aprender continuamente com cada interação</li>
        <li>Manter conversas fluidas e humanizadas</li>
      </ul>

      <h2>Comparação Prática</h2>
      <p>Veja um exemplo prático da diferença:</p>
      <p><strong>Cliente:</strong> "Preciso cancelar meu pedido, aconteceu um imprevisto"</p>
      
      <p><strong>Chatbot Tradicional:</strong> "Desculpe, não entendi. Digite 1 para vendas, 2 para suporte..."</p>
      
      <p><strong>IA Conversacional:</strong> "Entendo que você precisa cancelar seu pedido devido a um imprevisto. Posso ajudar com isso. Você poderia me informar o número do pedido para que eu possa verificar o status e processar o cancelamento?"</p>

      <h2>Qual Escolher?</h2>
      <p>A escolha depende dos seus objetivos:</p>
      <ul>
        <li><strong>Para respostas simples e FAQ:</strong> Chatbot tradicional pode ser suficiente</li>
        <li><strong>Para vendas e atendimento complexo:</strong> IA conversacional é essencial</li>
        <li><strong>Para experiência premium:</strong> IA conversacional é obrigatória</li>
      </ul>

      <h2>Conclusão</h2>
      <p>A IA conversacional representa o futuro do atendimento automatizado. Embora o investimento inicial seja maior, os resultados em satisfação do cliente e conversões compensam amplamente o custo.</p>
    `,
    category: "Tecnologia",
    author: "Equipe WhatsApp IA",
    date: "2024-01-10",
    readTime: "6 min",
    image: "/blog-ai-vs-traditional-chatbot-comparison.jpg",
    tags: ["ia conversacional", "chatbot", "tecnologia", "comparação"],
  },
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }))
}

async function getPost(slug: string) {
  return blogPosts[slug as keyof typeof blogPosts] || null
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)

  if (!post) {
    return {
      title: "Post não encontrado | Blog WhatsApp IA",
      description: "O post que você está procurando não foi encontrado.",
    }
  }

  return {
    title: `${post.title} | Blog WhatsApp IA`,
    description: post.excerpt,
    keywords: post.tags.join(", "),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://atendimentowhatsapp.ia.br/blog/${post.id}`,
      images: [post.image],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const blogPost = await getPost(params.slug)

  if (!blogPost) {
    notFound()
  }

  // JSON-LD Schema for Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blogPost.title,
    description: blogPost.excerpt,
    image: `https://atendimentowhatsapp.ia.br${blogPost.image}`,
    author: {
      "@type": "Organization",
      name: blogPost.author,
    },
    publisher: {
      "@type": "Organization",
      name: "WhatsApp IA",
      logo: {
        "@type": "ImageObject",
        url: "https://atendimentowhatsapp.ia.br/logo.png",
      },
    },
    datePublished: blogPost.date,
    dateModified: blogPost.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://atendimentowhatsapp.ia.br/blog/${blogPost.id}`,
    },
  }

  const relatedPosts = Object.values(blogPosts)
    .filter((post) => post.id !== blogPost.id)
    .slice(0, 2)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* JSON-LD Schema */}
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />

      {/* Article Header */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Button variant="ghost" asChild>
                <Link href="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Voltar ao Blog
                </Link>
              </Button>
            </div>

            <div className="text-center space-y-6 mb-12">
              <Badge variant="secondary">{blogPost.category}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-balance">{blogPost.title}</h1>
              <p className="text-xl text-muted-foreground text-pretty">{blogPost.excerpt}</p>

              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {blogPost.author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(blogPost.date).toLocaleDateString("pt-BR")}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {blogPost.readTime}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Share2 className="h-4 w-4 mr-2" />
                  Compartilhar
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Salvar para depois
                </Button>
              </div>
            </div>

            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-12">
              <Image src={blogPost.image || "/placeholder.svg"} alt={blogPost.title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-12 max-w-6xl mx-auto">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <article className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-ul:text-muted-foreground prose-li:text-muted-foreground">
                <div dangerouslySetInnerHTML={{ __html: blogPost.content }} />
              </article>

              <Separator className="my-12" />

              {/* Tags */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {blogPost.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator className="my-12" />

              {/* CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-2xl">Gostou do conteúdo?</CardTitle>
                  <CardDescription className="text-primary-foreground/90">
                    Implemente essas estratégias no seu negócio com nossa ajuda especializada.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" size="lg" asChild>
                    <Link href="https://wa.me/5511999999999?text=Olá! Li o artigo sobre automação e gostaria de implementar no meu negócio">
                      Falar com Especialista
                      <MessageCircle className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Sobre o Autor</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{blogPost.author}</h4>
                      <p className="text-sm text-muted-foreground">
                        Especialistas em automação e inteligência artificial para atendimento no WhatsApp.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Artigos Relacionados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedPosts.map((post) => (
                    <Link key={post.id} href={`/blog/${post.id}`} className="block group">
                      <div className="flex gap-3">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h4>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle>Newsletter</CardTitle>
                  <CardDescription>Receba nossos melhores conteúdos sobre IA e automação.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Inscrever-se</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
