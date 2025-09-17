"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Menu, X } from "lucide-react"
import { useState } from "react"

export { Header }
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <MessageCircle className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">
            WhatsApp<span className="text-secondary">IA</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Início
          </Link>
          <Link
            href="/como-funciona"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Como Funciona
          </Link>
          <Link href="/planos" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Planos
          </Link>
          <Link href="/faq" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            FAQ
          </Link>
          <Link href="/contato" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contato
          </Link>
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <Button variant="outline" asChild>
            <Link href="/contato">Falar com Vendas</Link>
          </Button>
          <Button asChild>
            <Link href="https://wa.me/5511999999999?text=Olá! Gostaria de conhecer o WhatsApp IA" target="_blank">
              Demonstração Grátis
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <Link href="/" className="block text-sm font-medium text-foreground hover:text-primary">
              Início
            </Link>
            <Link href="/como-funciona" className="block text-sm font-medium text-foreground hover:text-primary">
              Como Funciona
            </Link>
            <Link href="/planos" className="block text-sm font-medium text-foreground hover:text-primary">
              Planos
            </Link>
            <Link href="/faq" className="block text-sm font-medium text-foreground hover:text-primary">
              FAQ
            </Link>
            <Link href="/contato" className="block text-sm font-medium text-foreground hover:text-primary">
              Contato
            </Link>
            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/contato">Falar com Vendas</Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="https://wa.me/5511999999999?text=Olá! Gostaria de conhecer o WhatsApp IA" target="_blank">
                  Demonstração Grátis
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
