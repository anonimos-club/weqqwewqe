import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, User, ShoppingCart, Instagram, Music, ArrowRight, Menu } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-blue-100 border-b border-blue-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Menu className="h-6 w-6 text-gray-700 cursor-pointer" />
            </div>

            {/* Desktop navigation - hidden on mobile */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Início
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Comprar
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Contato
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                A Ticky
              </a>
            </nav>

            {/* Logo - centered on mobile, left-aligned on desktop */}
            <div className="flex items-center md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vzbW9A6hheeCOmF69yhgzzTcU6sYRc.png"
                alt="Ticky"
                className="h-10"
              />
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <Search className="h-5 w-5 text-gray-700 cursor-pointer" />
              <div className="hidden md:block">
                <User className="h-5 w-5 text-gray-700 cursor-pointer" />
              </div>
              <ShoppingCart className="h-5 w-5 text-gray-700 cursor-pointer" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Billboard */}
      <section className="relative bg-gradient-to-br from-blue-400 via-blue-500 to-pink-400 min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ticky_Banner_3-jXq5hGM2f0DFbA2VuxAMPnmdJdaZ2A.webp"
            alt="Billboard Ticky"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <a href="/products/pirulito-zero-acucar-sabor-algodao-doce-pack-4-pouches-16-unidades">
            <Button className="bg-transparent text-white border-2 border-white hover:bg-white hover:text-black px-8 py-3 text-lg font-medium rounded-full shadow-lg transition-colors">
              Comprar
            </Button>
          </a>
        </div>
      </section>

      {/* Product Features Section */}
      <section className="py-16 bg-transparent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design_sem_nome-OucAEYDFvAY9mTnuoQ5upVMOoIEv6E.webp"
              alt="Características do produto Ticky"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  60% OFF
                </span>
              </div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN-jg6duLZXhLtUrv5GBmR4OBZWjVg92b.webp"
                alt="Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-gray-900">
                Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)
              </h1>
              <div className="text-2xl font-bold text-gray-900">R$ 19,90</div>
              <div className="space-y-4">
                <a href="/products/pirulito-zero-acucar-sabor-algodao-doce-pack-4-pouches-16-unidades">
                  <Button className="w-full bg-black text-white hover:bg-gray-800 py-3 text-lg">Comprar</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Produtos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a href="/products/pirulito-zero-acucar-sabor-algodao-doce-pack-4-pouches-16-unidades">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      60% OFF
                    </span>
                  </div>
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN%20%281%29-MITMuj2vGfdMHA8JgmtF7zudSEk5pX.webp"
                    alt="Pirulito Zero Açúcar - Sabor Algodão Doce"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)
                  </h3>
                  <p className="text-lg font-bold text-gray-900">R$ 19,90</p>
                </div>
              </Card>
            </a>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CINZA-4-HcB8Cm2sGnyvUzyS3xPHJkgGscTvgI.webp"
                alt="Em Breve"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">Em Breve</h3>
              </div>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CINZA-4%20%281%29-mmKrV0JZ9T2gJSEHDd0WvyWLcdgi8I.webp"
                alt="Em Breve"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">Em Breve</h3>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-blue-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Tem mais vindo por aí... quer saber mais? Inscreva-se!
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <Input type="email" placeholder="E-mail" className="flex-1 bg-white border-gray-300" />
            <Button className="bg-gray-800 text-white hover:bg-gray-700">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex justify-center space-x-6 mt-8">
            <Instagram className="h-6 w-6 text-gray-700 cursor-pointer hover:text-gray-900" />
            <Music className="h-6 w-6 text-gray-700 cursor-pointer hover:text-gray-900" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p>© 2025, Ticky Com tecnologia da Shopify</p>
            <p className="mt-2">Política de privacidade</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
