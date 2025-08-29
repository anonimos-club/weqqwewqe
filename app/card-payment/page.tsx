"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle, CreditCard, Shield, Lock } from "lucide-react"

export default function CardPaymentPage() {
  const searchParams = useSearchParams()
  const transactionId = searchParams.get("transactionId")
  const externalId = searchParams.get("externalId")
  const quantity = searchParams.get("quantity") || "1"
  const total = searchParams.get("total") || "19.90"
  const paymentMethod = searchParams.get("paymentMethod") || "credit_card"

  const [paymentStatus, setPaymentStatus] = useState<"processing" | "authorized" | "failed">("processing")
  const [processingTime, setProcessingTime] = useState(0)

  useEffect(() => {
    if (!transactionId) return

    // Simulate payment processing
    const processingTimer = setInterval(() => {
      setProcessingTime((prev) => prev + 1)
    }, 1000)

    // Simulate payment completion after 3-5 seconds
    const completionTimer = setTimeout(
      () => {
        // Simulate 95% success rate
        const success = Math.random() > 0.05
        setPaymentStatus(success ? "authorized" : "failed")
        clearInterval(processingTimer)
      },
      3000 + Math.random() * 2000,
    )

    return () => {
      clearInterval(processingTimer)
      clearTimeout(completionTimer)
    }
  }, [transactionId])

  if (paymentStatus === "authorized") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-green-600 mb-2">Pagamento Aprovado!</h1>
          <p className="text-gray-600 mb-6">
            Seu pagamento com {paymentMethod === "credit_card" ? "cartão de crédito" : "cartão de débito"} foi
            processado com sucesso. Você receberá um e-mail de confirmação em breve.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600">ID do pedido: {externalId}</p>
            <p className="text-sm text-gray-600">Valor: R$ {total.replace(".", ",")}</p>
          </div>
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <Link href="/">Voltar ao início</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (paymentStatus === "failed") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-red-600 mb-2">Pagamento Recusado</h1>
          <p className="text-gray-600 mb-6">
            Não foi possível processar seu pagamento. Verifique os dados do cartão e tente novamente.
          </p>
          <div className="space-y-3 mb-6">
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/checkout">Tentar novamente</Link>
            </Button>
            <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
              <Link href="/">Voltar ao início</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/checkout" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </Link>
          <Link href="/" className="text-2xl font-bold text-black">
            Ticky
          </Link>
          <div></div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">
            Processando Pagamento {paymentMethod === "credit_card" ? "com Cartão de Crédito" : "com Cartão de Débito"}
          </h1>
          <p className="text-gray-600">Aguarde enquanto processamos seu pagamento...</p>
          {externalId && <p className="text-sm text-gray-500 mt-2">ID do pedido: {externalId}</p>}
        </div>

        {/* Processing Animation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 mb-6 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <CreditCard className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-blue-800 font-medium mb-2">Processando pagamento...</p>
          <p className="text-blue-600 text-sm">Tempo decorrido: {processingTime}s</p>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h2 className="font-semibold mb-4">Resumo do pedido</h2>
          <div className="flex items-center space-x-4 mb-4">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN%20%281%29-MITMuj2vGfdMHA8JgmtF7zudSEk5pX.webp"
              alt="Pirulito Ticky"
              width={60}
              height={60}
              className="rounded-lg"
            />
            <div className="flex-1">
              <p className="font-medium text-sm">Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches</p>
              <p className="text-gray-600 text-sm">Quantidade: {quantity}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg">R$ {total.replace(".", ",")}</p>
            </div>
          </div>
        </div>

        {/* Security Information */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-3">
            <Shield className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-900">Pagamento Seguro</h3>
          </div>
          <div className="space-y-2 text-green-800 text-sm">
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4" />
              <span>Seus dados estão protegidos com criptografia SSL</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Transação processada por gateway seguro</span>
            </div>
            <div className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>Não armazenamos dados completos do cartão</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Após a confirmação do pagamento, você receberá um e-mail de confirmação.</p>
          <p className="mt-2">
            Dúvidas? Entre em contato conosco pelo{" "}
            <Link href="#" className="text-blue-600 hover:underline">
              WhatsApp
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
