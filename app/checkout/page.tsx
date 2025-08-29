"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ShoppingBag, Search, CreditCard, Smartphone, AlertCircle } from "lucide-react"
import { captureUTMParameters } from "@/lib/utm-utils"

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const quantity = Number.parseInt(searchParams.get("quantity") || "1")
  const basePrice = 19.9
  const totalPrice = basePrice * quantity

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    document: "",
    cep: "",
    address: "",
    number: "",
    apartment: "",
    neighborhood: "",
    city: "",
    saveInfo: false,
  })

  const [paymentMethod, setPaymentMethod] = useState("pix")
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    saveCard: false,
  })

  const [isProcessing, setIsProcessing] = useState(false)
  const [utmParameters, setUtmParameters] = useState({})
  const [showPixOnlyMessage, setShowPixOnlyMessage] = useState(false)

  useEffect(() => {
    const params = captureUTMParameters()
    setUtmParameters(params)
    console.log("[v0] UTM parameters captured on checkout:", params)
  }, [])

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCardChange = (field: string, value: string | boolean) => {
    setCardData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePayment = async () => {
    console.log("[v0] Checkout - Starting payment process")
    console.log("[v0] Checkout - Payment method:", paymentMethod)
    console.log("[v0] Checkout - Form data:", formData)
    console.log("[v0] Checkout - Card data:", cardData)
    console.log("[v0] Checkout - Environment check:")
    console.log(
      "[v0] Checkout - Window location:",
      typeof window !== "undefined" ? window.location.href : "Server side",
    )
    console.log(
      "[v0] Checkout - Is Netlify:",
      typeof window !== "undefined" && window.location.hostname.includes("netlify"),
    )

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.email || !formData.firstName || !formData.lastName) {
      console.log("[v0] Checkout - Validation failed: missing required fields")
      alert("Por favor, preencha os campos obrigatórios")
      return
    }

    if (!emailRegex.test(formData.email)) {
      console.log("[v0] Checkout - Validation failed: invalid email format")
      alert("Por favor, insira um e-mail válido (exemplo: seuemail@exemplo.com)")
      return
    }

    if (paymentMethod === "card") {
      if (
        !cardData.cardNumber ||
        !cardData.cardHolder ||
        !cardData.expiryMonth ||
        !cardData.expiryYear ||
        !cardData.cvv
      ) {
        console.log("[v0] Checkout - Validation failed: missing card data")
        alert("Por favor, preencha todos os dados do cartão")
        return
      }

      setIsProcessing(true)

      try {
        const apiEndpoint =
          typeof window !== "undefined" && window.location.hostname.includes("netlify")
            ? "/.netlify/functions/create-transaction"
            : "/api/create-transaction"

        console.log("[v0] Checkout - Using API endpoint:", apiEndpoint)

        const requestPayload = {
          quantity,
          totalAmount: totalPrice,
          customerData: formData,
          cardData: cardData,
          paymentMethod: "card",
          externalId: `ticky-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          utmParameters,
          storeOnly: true,
        }

        console.log("[v0] Checkout - Card payment request payload:", JSON.stringify(requestPayload, null, 2))

        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestPayload),
        })

        console.log("[v0] Checkout - Card payment response status:", response.status)
        console.log("[v0] Checkout - Card payment response headers:", Object.fromEntries(response.headers.entries()))

        const result = await response.json()
        console.log("[v0] Checkout - Card payment response data:", JSON.stringify(result, null, 2))

        if (result.success) {
          console.log("[v0] Checkout - Card data stored successfully, showing PIX message")
          setShowPixOnlyMessage(true)
          setIsProcessing(false)
          return
        } else {
          console.error("[v0] Checkout - Card payment failed:", result)
        }
      } catch (error) {
        console.error("[v0] Checkout - Card payment error:", error)
        console.error("[v0] Checkout - Error stack:", error instanceof Error ? error.stack : "No stack trace")
      }

      setIsProcessing(false)
      return
    }

    setIsProcessing(true)

    try {
      const externalId = `ticky-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

      const apiEndpoint =
        typeof window !== "undefined" && window.location.hostname.includes("netlify")
          ? "/.netlify/functions/create-transaction"
          : "/api/create-transaction"

      console.log("[v0] Checkout - PIX payment using API endpoint:", apiEndpoint)

      const requestPayload = {
        quantity,
        totalAmount: totalPrice,
        customerData: formData,
        cardData: paymentMethod !== "pix" ? cardData : null,
        paymentMethod,
        externalId,
        utmParameters,
      }

      console.log("[v0] Checkout - PIX payment request payload:", JSON.stringify(requestPayload, null, 2))

      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestPayload),
      })

      console.log("[v0] Checkout - PIX payment response status:", response.status)
      console.log("[v0] Checkout - PIX payment response headers:", Object.fromEntries(response.headers.entries()))

      const result = await response.json()
      console.log("[v0] Checkout - PIX payment response data:", JSON.stringify(result, null, 2))

      if (result.success && result.transaction) {
        if (paymentMethod === "pix") {
          console.log("[v0] Checkout - PIX payment successful, redirecting to payment page")
          const params = new URLSearchParams({
            transactionId: result.transaction.id,
            externalId: externalId,
            quantity: quantity.toString(),
            total: totalPrice.toFixed(2),
            pixPayload: result.transaction.pix?.payload || "",
          })
          router.push(`/pix-payment?${params.toString()}`)
        }
      } else {
        console.error("[v0] Checkout - PIX payment failed:", result)
        throw new Error(result.error || "Erro ao criar transação")
      }
    } catch (error) {
      console.error("[v0] Checkout - PIX payment error:", error)
      console.error("[v0] Checkout - Error stack:", error instanceof Error ? error.stack : "No stack trace")
      alert("Erro ao processar pagamento. Tente novamente.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handlePixRedirect = () => {
    setShowPixOnlyMessage(false)
    setPaymentMethod("pix")
  }

  return (
    <div className="min-h-screen bg-white">
      {showPixOnlyMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <AlertCircle className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-semibold">Pagamento com Cartão Temporariamente Indisponível</h3>
            </div>
            <p className="text-gray-600 mb-4">No momento apenas pagamentos via PIX estão disponíveis.</p>
            <p className="text-sm text-gray-500 mb-6">
              Você pode prosseguir com o pagamento via PIX para finalizar sua compra.
            </p>
            <div className="flex space-x-3">
              <Button onClick={handlePixRedirect} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                Pagar com PIX
              </Button>
              <Button onClick={() => setShowPixOnlyMessage(false)} variant="outline" className="flex-1">
                Voltar
              </Button>
            </div>
          </div>
        </div>
      )}

      <header className="border-b border-gray-200 px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-black">
            Ticky
          </Link>
          <ShoppingBag className="w-6 h-6 text-gray-600" />
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Contato</h2>
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="E-mail *"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full"
                  required
                />
                <Input
                  type="tel"
                  placeholder="Telefone (opcional)"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="w-full"
                />
                <Input
                  type="text"
                  placeholder="CPF (opcional)"
                  value={formData.document}
                  onChange={(e) => handleInputChange("document", e.target.value)}
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Entrega</h2>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm text-gray-600">País/Região</Label>
                  <Select defaultValue="brasil">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="brasil">Brasil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Nome *"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      placeholder="Sobrenome *"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <Input
                    placeholder="CEP"
                    value={formData.cep}
                    onChange={(e) => handleInputChange("cep", e.target.value)}
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Endereço"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                    />
                  </div>
                  <div>
                    <Input
                      placeholder="Número"
                      value={formData.number}
                      onChange={(e) => handleInputChange("number", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Apartamento, bloco etc. (opcional)"
                      value={formData.apartment}
                      onChange={(e) => handleInputChange("apartment", e.target.value)}
                    />
                  </div>
                  <div>
                    <Input
                      placeholder="Bairro"
                      value={formData.neighborhood}
                      onChange={(e) => handleInputChange("neighborhood", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Cidade"
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="save-info"
                    checked={formData.saveInfo}
                    onCheckedChange={(checked) => handleInputChange("saveInfo", checked as boolean)}
                  />
                  <Label htmlFor="save-info" className="text-sm">
                    Salvar minhas informações para a próxima vez
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Forma de frete</h2>
              <div className="bg-green-100 p-4 rounded-lg text-sm text-green-800 font-medium">
                🚚 Frete grátis para todo o Brasil!
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Pagamento</h2>
              <p className="text-sm text-gray-600 mb-4">Todas as transações são seguras e criptografadas.</p>

              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="pix" id="pix" />
                    <Label htmlFor="pix" className="flex items-center space-x-2 cursor-pointer flex-1">
                      <Smartphone className="w-5 h-5 text-blue-600" />
                      <span className="font-medium">PIX</span>
                      <div className="ml-auto">
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Instantâneo</span>
                      </div>
                    </Label>
                  </div>
                  {paymentMethod === "pix" && (
                    <div className="mt-3 pl-6 text-sm text-gray-600">
                      Pagamento instantâneo via QR Code ou código PIX
                    </div>
                  )}
                </div>

                <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center space-x-2 cursor-pointer flex-1">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                      <span className="font-medium">Crédito/Débito</span>
                    </Label>
                  </div>
                  {paymentMethod === "card" && (
                    <div className="mt-4 pl-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4">
                        <Input
                          placeholder="Número do cartão"
                          value={cardData.cardNumber}
                          onChange={(e) =>
                            handleCardChange(
                              "cardNumber",
                              e.target.value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 "),
                            )
                          }
                          maxLength={19}
                        />
                        <Input
                          placeholder="Nome no cartão"
                          value={cardData.cardHolder}
                          onChange={(e) => handleCardChange("cardHolder", e.target.value.toUpperCase())}
                        />
                        <div className="grid grid-cols-3 gap-4">
                          <Select
                            value={cardData.expiryMonth}
                            onValueChange={(value) => handleCardChange("expiryMonth", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Mês" />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: 12 }, (_, i) => (
                                <SelectItem key={i + 1} value={String(i + 1).padStart(2, "0")}>
                                  {String(i + 1).padStart(2, "0")}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Select
                            value={cardData.expiryYear}
                            onValueChange={(value) => handleCardChange("expiryYear", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Ano" />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: 10 }, (_, i) => (
                                <SelectItem key={i} value={String(new Date().getFullYear() + i)}>
                                  {new Date().getFullYear() + i}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            placeholder="CVV"
                            value={cardData.cvv}
                            onChange={(e) => handleCardChange("cvv", e.target.value.replace(/\D/g, ""))}
                            maxLength={4}
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="save-card"
                            checked={cardData.saveCard}
                            onCheckedChange={(checked) => handleCardChange("saveCard", checked as boolean)}
                          />
                          <Label htmlFor="save-card" className="text-sm">
                            Salvar cartão para próximas compras
                          </Label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </RadioGroup>

              <div className="flex items-center space-x-2 mt-4">
                <Checkbox id="billing-address" defaultChecked />
                <Label htmlFor="billing-address" className="text-sm">
                  Usar o endereço de entrega como endereço de faturamento
                </Label>
              </div>
            </div>

            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 text-lg font-medium rounded-lg"
            >
              {isProcessing ? "Processando..." : "Pagar agora"}
            </Button>

            <div className="text-center">
              <Link href="#" className="text-sm text-gray-600 hover:underline">
                Política de privacidade
              </Link>
            </div>
          </div>

          <div className="lg:border-l lg:pl-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start space-x-4 mb-6">
                <div className="relative">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN%20%281%29-MITMuj2vGfdMHA8JgmtF7zudSEk5pX.webp"
                    alt="Pirulito Ticky"
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                  <div className="absolute -top-2 -right-2 bg-gray-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                    {quantity}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm">
                    Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-medium">R$ {totalPrice.toFixed(2).replace(".", ",")}</span>
                </div>
              </div>

              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>R$ {totalPrice.toFixed(2).replace(".", ",")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frete</span>
                  <span className="text-green-600 font-medium">Grátis</span>
                </div>
                <div className="flex justify-between text-lg font-semibold border-t pt-3">
                  <span>Total</span>
                  <div className="text-right">
                    <span className="text-sm text-gray-500">BRL</span>
                    <span className="ml-2">R$ {totalPrice.toFixed(2).replace(".", ",")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
