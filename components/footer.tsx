import Link from "next/link"
import { MessageCircle, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const Footer = () => {
  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <MessageCircle className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">
                WhatsApp<span className="text-secondary">IA</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Transforme seu atendimento no WhatsApp com nossa IA avançada. Atendimento 24/7, respostas instantâneas e
              conversões otimizadas.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Navegação</h3>
            <nav className="space-y-2">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-primary">
                Início
              </Link>
              <Link href="/como-funciona" className="block text-sm text-muted-foreground hover:text-primary">
                Como Funciona
              </Link>
              <Link href="/planos" className="block text-sm text-muted-foreground hover:text-primary">
                Planos
              </Link>
              <Link href="/faq" className="block text-sm text-muted-foreground hover:text-primary">
                FAQ
              </Link>
              <Link href="/blog" className="block text-sm text-muted-foreground hover:text-primary">
                Blog
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Contato</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contato@atendimentowhatsapp.ia.br</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Newsletter</h3>
            <p className="text-sm text-muted-foreground">Receba dicas sobre automação e IA para seu negócio.</p>
            <div className="flex space-x-2">
              <Input type="email" placeholder="Seu e-mail" className="flex-1" />
              <Button size="sm">Inscrever</Button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">© 2024 WhatsApp IA. Todos os direitos reservados.</p>
            <div className="flex space-x-4">
              <Link href="/privacidade" className="text-sm text-muted-foreground hover:text-primary">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="text-sm text-muted-foreground hover:text-primary">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
export default Footer
