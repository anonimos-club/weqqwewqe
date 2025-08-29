"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  User,
  ShoppingCart,
  Instagram,
  Music,
  ArrowRight,
  Plus,
  Minus,
  Menu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function ProductPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const router = useRouter()

  const productImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN%20%281%29-MITMuj2vGfdMHA8JgmtF7zudSEk5pX.webp",
      alt: "Pack 4 Pouches - Algodão Doce",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design_sem_nome_3-VuaWBdhhOmj8AkTpqapkLZH08d0LDe.webp",
      alt: "Embalagem Individual - Algodão Doce",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ALGODAO-PRIMARIA-PACK-3YVifNPMgqwNcCw6J73odcAqDrzU5z.webp",
      alt: "4 Pirulitos Individuais",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design_sem_nome-OucAEYDFvAY9mTnuoQ5upVMOoIEv6E.webp",
      alt: "Características do Produto",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bala_ticky-NqUX3yQveA4KgsbLexzkJecUlHQaKc.webp",
      alt: "Informação Nutricional e Ingredientes",
    },
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1)
  }

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
  }

  const goToCheckout = () => {
    router.push(`/checkout?quantity=${quantity}`)
  }

  const basePrice = 19.9
  const totalPrice = basePrice * quantity

  return (
    <div className="min-h-screen bg-white">
      {/* Header - identical to homepage */}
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

      {/* Product Section */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images Carousel */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  60% OFF
                </div>

                <img
                  src={productImages[currentImageIndex].src || "/placeholder.svg"}
                  alt={productImages[currentImageIndex].alt}
                  className="w-full h-full object-contain"
                />

                {/* Navigation arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
                >
                  <ChevronLeft className="h-5 w-5 text-gray-700" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
                >
                  <ChevronRight className="h-5 w-5 text-gray-700" />
                </button>

                {/* Image counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full text-sm font-medium">
                  {currentImageIndex + 1}/{productImages.length}
                </div>
              </div>

              {/* Thumbnail navigation */}
              <div className="grid grid-cols-5 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      currentImageIndex === index
                        ? "border-pink-400 ring-2 ring-pink-200"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)
              </h1>

              <div className="text-2xl font-bold text-gray-900">
                R$ {totalPrice.toFixed(2).replace(".", ",")}
                {quantity > 1 && (
                  <span className="text-lg text-gray-600 ml-2">(R$ {basePrice.toFixed(2).replace(".", ",")} cada)</span>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantidade</label>
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-10 w-10 bg-transparent"
                      onClick={decreaseQuantity}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <div className="px-4 py-2 border rounded-md min-w-[60px] text-center font-medium">{quantity}</div>
                    <Button variant="outline" size="sm" className="h-10 w-10 bg-transparent" onClick={increaseQuantity}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full py-3 text-lg border-gray-300 hover:bg-gray-50 bg-transparent"
                  >
                    Adicionar ao carrinho
                  </Button>
                  <Button className="w-full bg-black text-white hover:bg-gray-800 py-3 text-lg" onClick={goToCheckout}>
                    Compre já
                  </Button>
                </div>
              </div>

              {/* Product Features */}
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Pirulito Zero Açúcar Sabor Algodão Doce.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Pack com 4 pouches, cada um com 4 unidades.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Doce, leve e viciante como você nunca viu.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Embalagem super cool, feita pra ir com você pra qualquer lugar.</span>
                </div>
              </div>
            </div>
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
