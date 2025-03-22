/**
 * Página principal do site de aniversário da Ana Julia
 * Este arquivo contém toda a estrutura e funcionalidade da landing page
 */

"use client" // Indica que este é um componente do lado do cliente

import type React from "react"
import { db, collection, addDoc } from '../lib/firebaseConfig'; // Configuração do Firebase
import { Button } from "@/components/ui/button" // Componentes de UI personalizados
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Cake,
  Calendar,
  Clock,
  Gift,
  Heart,
  MapPin,
  Menu,
  Moon,
  PartyPopper,
  Phone,
  Send,
  Star,
  Sun,
  X,
} from "lucide-react" // Ícones utilizados na interface
import Image from "next/image" // Componente de imagem otimizado do Next.js
import { useEffect, useState } from "react" // Hooks do React

/**
 * Componente principal da landing page
 * Contém toda a estrutura e funcionalidade da página
 */
export default function AniversarioLandingPage() {
  // Estados para gerenciar o formulário e a interface
  const [nome, setNome] = useState("") // Nome do convidado
  const [email, setEmail] = useState("") // Email do convidado
  const [mensagem, setMensagem] = useState("") // Mensagem opcional
  const [confirmado, setConfirmado] = useState(false) // Status da confirmação
  const [isMenuOpen, setIsMenuOpen] = useState(false) // Estado do menu mobile
  const [isDarkMode, setIsDarkMode] = useState(false) // Estado do modo escuro
  const [mounted, setMounted] = useState(false) // Estado para controlar a montagem do componente

  // Função para alternar o menu mobile
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Função para alternar entre modo claro e escuro
  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    localStorage.setItem('darkMode', JSON.stringify(newDarkMode))
  }

  // Efeito para controlar a montagem do componente e carregar preferências
  useEffect(() => {
    setMounted(true)
    // Carrega a preferência do modo escuro do localStorage
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode !== null) {
      setIsDarkMode(JSON.parse(savedDarkMode))
    }
  }, [])

  // Efeito para aplicar a classe 'dark' ao elemento html quando o modo escuro estiver ativado
  useEffect(() => {
    if (mounted) {
      if (isDarkMode) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [isDarkMode, mounted])

  /**
   * Função para processar o envio do formulário
   * Salva os dados no Firestore e atualiza o estado da interface
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      // Adiciona os dados do formulário ao Firestore
      await addDoc(collection(db, "confirmacoes"), {
        nome,
        email,
        mensagem,
        data: new Date().toISOString(), // Adiciona a data da confirmação
      });
  
      // Atualiza o estado para mostrar a mensagem de sucesso
      setConfirmado(true);
    } catch (error) {
      console.error("Erro ao enviar dados: ", error);
      alert("Ocorreu um erro ao confirmar sua presença. Tente novamente.");
    }
  };

  // Data do aniversário
  const dataAniversario = new Date("2025-05-18T14:00:00")

  return (
    // Estrutura principal da página
    <div className="flex min-h-screen flex-col bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* Cabeçalho com navegação */}
      <header className="sticky top-0 z-40 w-full border-b border-purple-200 dark:border-purple-900 bg-white/95 dark:bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60">
        <div className="container flex h-16 items-center justify-between">
          {/* Lado esquerdo: Logo e Switch */}
          <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <Cake className="h-6 w-6 text-purple-700 dark:text-purple-500" />
              <span className="text-xl font-bold text-purple-700 dark:text-purple-500">Ana Júlia</span>
            </div>

            {/* Switch para modo escuro/claro */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-purple-200 dark:bg-purple-900 text-purple-700 dark:text-purple-400 
                       transition-all duration-300 ease-in-out hover:scale-110 hover:bg-purple-300 dark:hover:bg-purple-800
                       focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400"
              aria-label={isDarkMode ? "Ativar modo claro" : "Ativar modo escuro"}
            >
              {mounted && (isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
            </button>
          </div>

          {/* Menu para desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#sobre"
              className="text-sm font-medium text-purple-700 dark:text-purple-500 hover:text-purple-900 dark:hover:text-purple-400 transition-colors duration-300 hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Sobre
            </a>
            <a
              href="#detalhes"
              className="text-sm font-medium text-purple-700 dark:text-purple-500 hover:text-purple-900 dark:hover:text-purple-400 transition-colors duration-300 hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('detalhes')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Detalhes
            </a>
            <a
              href="#rsvp"
              className="text-sm font-medium text-purple-700 dark:text-purple-500 hover:text-purple-900 dark:hover:text-purple-400 transition-colors duration-300 hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Confirme sua presença
            </a>
          </nav>

          {/* Botão de menu para mobile */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              className="p-2 text-purple-600 dark:text-purple-400"
              onClick={toggleMenu}
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div 
          className={`md:hidden absolute w-full bg-white dark:bg-gray-900 border-b border-purple-200 dark:border-purple-900 z-50 
                     transform transition-all duration-300 ease-in-out ${
                       isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
                     }`}
        >
          <nav className="container py-4 flex flex-col space-y-4">
            <a
              href="#sobre"
              className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 transition-colors duration-300 hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
                setIsMenuOpen(false);
              }}
            >
              Sobre
            </a>
            <a
              href="#detalhes"
              className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 transition-colors duration-300 hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('detalhes')?.scrollIntoView({ behavior: 'smooth' });
                setIsMenuOpen(false);
              }}
            >
              Detalhes
            </a>
            <a
              href="#rsvp"
              className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 transition-colors duration-300 hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
                setIsMenuOpen(false);
              }}
            >
              Confirme sua presença!
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Seção Hero com informações principais */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-purple-200 to-white dark:from-purple-900 dark:to-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="inline-block rounded-full bg-purple-200 dark:bg-purple-900 p-2 ring-2 ring-purple-500 dark:ring-purple-700">
                <PartyPopper className="h-10 w-10 text-purple-700 dark:text-purple-500" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-purple-900 dark:text-purple-400">
                Ana Julia faz 1 aninho!
              </h1>
              <p className="max-w-[700px] text-purple-700 dark:text-purple-500 md:text-xl">
                Venha celebrar conosco este momento especial!
              </p>
              <div className="flex flex-row sm:flex-wrap justify-center gap-4 mt-8">
                <div className="flex flex-col items-center p-4 w-[160px]">
                  <Calendar className="h-8 w-8 text-purple-700 dark:text-purple-500 mb-2" />
                  <span className="text-sm text-purple-900 dark:text-purple-400 font-medium">18 de Maio</span>
                  <span className="text-xs text-purple-700 dark:text-purple-500">19:00h</span>
                </div>

                <div className="flex flex-col items-center p-4 w-[160px]">
                  <MapPin className="h-8 w-8 text-purple-700 dark:text-purple-500 mb-2" />
                  <span className="text-sm text-purple-900 dark:text-purple-400 font-medium">Festeja Kids</span>
                  <span className="text-xs text-purple-700 dark:text-purple-500">Marechal Hermes</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Sobre com foto e descrição */}
        <section id="sobre" className="w-full py-12 md:py-24 lg:py-32 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex justify-center">
                <div className="relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-8 border-purple-400 dark:border-purple-800">
                  <div className="absolute inset-0 bg-purple-300 dark:bg-purple-900 flex items-center justify-center">
                    <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden' }}>
                      <Image
                        src="/anaju.jpg"
                        alt="Ana Julia"
                        fill
                        sizes="(max-width: 640px) 250px, (max-width: 768px) 300px, (max-width: 1024px) 350px, 400px"
                        priority
                        className="object-cover"
                        style={{ objectPosition: 'center' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="inline-block rounded-lg px-3 py-1 text-sm text-purple-900 dark:text-purple-400">
                  Nossa princesa
                </div>
                <h2 className="text-3xl font-bold tracking-tighter text-purple-900 dark:text-purple-400 md:text-4xl">
                  Um ano de alegria e amor!
                </h2>
                <p className="text-purple-700 dark:text-purple-500 md:text-lg">
                  Há um ano, nossa pequena Ana Julia chegou para iluminar nossas vidas. Cada sorriso, cada descoberta,
                  cada momento tem sido uma bênção. Agora, queremos compartilhar essa felicidade com todos que fazem
                  parte da nossa história.
                </p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-6 w-6 fill-purple-500 dark:fill-purple-700 text-purple-500 dark:text-purple-700"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Detalhes com informações da festa */}
        <section id="detalhes" className="w-full py-12 md:py-24 lg:py-32 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg px-3 py-1 text-sm text-purple-900 dark:text-purple-400">
                  Detalhes da Festa
                </div>
                <h2 className="text-3xl font-bold tracking-tighter text-purple-900 dark:text-purple-400 md:text-4xl/tight">
                  Venha se divertir conosco!
                </h2>
                <p className="max-w-[900px] text-purple-700 dark:text-purple-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Preparamos uma festa especial para celebrar o primeiro aninho da Ana Julia.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="border-purple-200 dark:border-purple-800 h-full bg-transparent">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4 h-full">
                  <div className="rounded-full bg-purple-100 dark:bg-purple-900 p-3">
                    <Cake className="h-8 w-8 text-purple-700 dark:text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-purple-900 dark:text-purple-400">Bolo e Doces</h3>
                  <p className="text-purple-700 dark:text-purple-500 flex-grow">
                    Deliciosos doces, bolo temático e muitas guloseimas para adoçar o dia.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-purple-200 dark:border-purple-800 h-full bg-transparent">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4 h-full">
                  <div className="rounded-full bg-purple-100 dark:bg-purple-900 p-3">
                    <Gift className="h-8 w-8 text-purple-700 dark:text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-purple-900 dark:text-purple-400">Presentes</h3>
                  <p className="text-purple-700 dark:text-purple-500 flex-grow">
                    Se desejar presentear, Ana Julia usa tamanho 1 ano. Sugestões: roupas, brinquedos educativos ou
                    livros infantis.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-purple-200 dark:border-purple-800 h-full bg-transparent sm:col-span-2 lg:col-span-1">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4 h-full">
                  <div className="rounded-full bg-purple-100 dark:bg-purple-900 p-3">
                    <Heart className="h-8 w-8 text-purple-700 dark:text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-purple-900 dark:text-purple-400">Lembrancinhas</h3>
                  <p className="text-purple-700 dark:text-purple-500 flex-grow">
                    Preparamos lembrancinhas especiais para que todos levem um pouquinho dessa alegria para casa.
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="mt-12 text-center">
              <div className="inline-block rounded-lg px-4 py-2 text-purple-900 dark:text-purple-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span><a href="https://www.google.com/maps/place/Festeja+Kids+Festas+2/@-22.8570072,-43.3662925,14.88z/data=!4m14!1m7!3m6!1s0x996301254c0387:0x2792ec3dc55ceac1!2sFesteja+Kids+Festas+2!8m2!3d-22.8580833!4d-43.3650822!16s%2Fg%2F11rwnhl6mf!3m5!1s0x996301254c0387:0x2792ec3dc55ceac1!8m2!3d-22.8580833!4d-43.3650822!16s%2Fg%2F11rwnhl6mf?entry=ttu&g_ep=EgoyMDI1MDMxOS4xIKXMDSoASAFQAw%3D%3D" target="_blank">Como chegar: Festeja Kids - Marechal Hermes</a></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Galeria */}
        <section className="w-full py-12 md:py-24 lg:py-32 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <div className="inline-block rounded-lg px-3 py-1 text-sm text-purple-900 dark:text-purple-400">
                  Momentos Especiais
                </div>
                <h2 className="text-3xl font-bold tracking-tighter text-purple-900 dark:text-purple-400 md:text-4xl/tight">
                  Um ano de memórias
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
              {[
                { src: '/anaju.jpg', alt: 'Ana Julia 1' },
                { src: '/anaju2.jpg', alt: 'Ana Julia 2' },
                { src: '/anaju3.jpg', alt: 'Ana Julia 3' },
                { src: '/anaju4.jpg', alt: 'Ana Julia 4' },
                { src: '/anaju5.jpg', alt: 'Ana Julia 5' },
                { src: '/anaju6.jpg', alt: 'Ana Julia 6' },
                { src: '/anaju7.jpg', alt: 'Ana Julia 7' },
                { src: '/anaju8.jpg', alt: 'Ana Julia 8' }
              ].map((foto, index) => (
                <div
                  key={index}
                  className="aspect-square overflow-hidden rounded-lg border-2 border-purple-200 dark:border-purple-800"
                >
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    width={300}
                    height={300}
                    className="h-full w-full object-cover transition-all hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Seção RSVP com formulário de confirmação */}
        <section id="rsvp" className="w-full py-12 md:py-24 lg:py-32 bg-purple-50 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter text-purple-900 dark:text-purple-400 md:text-4xl/tight">
                  Confirme sua presença
                </h2>
                <p className="max-w-[600px] text-purple-700 dark:text-purple-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Por favor, confirme sua presença até o dia 01/05/2025 para que possamos organizar tudo com carinho.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-md space-y-4 mt-8">
              {confirmado ? (
                <Card className="bg-white dark:bg-gray-800 border-purple-200 dark:border-purple-800">
                  <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full bg-purple-100 dark:bg-purple-900 p-3">
                      <PartyPopper className="h-8 w-8 text-purple-700 dark:text-purple-500" />
                    </div>
                    <h3 className="text-xl font-bold text-purple-900 dark:text-purple-400">Presença Confirmada!</h3>
                    <p className="text-purple-700 dark:text-purple-500">
                      Obrigado por confirmar sua presença! Estamos ansiosos para celebrar com você.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="nome" className="text-sm font-medium text-purple-900 dark:text-purple-400">
                      Nome
                    </label>
                    <Input
                      id="nome"
                      placeholder="Seu nome"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      required
                      className="border-purple-200 dark:border-purple-800 focus:border-purple-400 dark:focus:border-purple-600 focus:ring-purple-400 dark:focus:ring-purple-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-purple-900 dark:text-purple-400">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="border-purple-200 dark:border-purple-800 focus:border-purple-400 dark:focus:border-purple-600 focus:ring-purple-400 dark:focus:ring-purple-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="mensagem" className="text-sm font-medium text-purple-900 dark:text-purple-400">
                      Mensagem (opcional)
                    </label>
                    <Textarea
                      id="mensagem"
                      placeholder="Deixe uma mensagem para a aniversariante"
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                      className="border-purple-200 dark:border-purple-800 focus:border-purple-400 dark:focus:border-purple-600 focus:ring-purple-400 dark:focus:ring-purple-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-purple-700 hover:bg-purple-800 text-white dark:bg-purple-800 dark:hover:bg-purple-700"
                  >
                    <Send className="mr-2 h-4 w-4" /> Confirmar Presença
                  </Button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="w-full border-t border-purple-200 dark:border-purple-900 bg-white dark:bg-gray-900 py-6">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="flex items-center gap-2">
              <Cake className="h-6 w-6 text-purple-700 dark:text-purple-500" />
            </div>
            <p className="text-sm text-purple-700 dark:text-purple-500">&copy; Ana Júlia - Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  )
}