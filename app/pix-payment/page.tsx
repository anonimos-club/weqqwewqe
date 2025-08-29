"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Copy, Check, ArrowLeft, CheckCircle } from "lucide-react"

export default function PixPaymentPage() {
  const searchParams = useSearchParams()
  const transactionId = searchParams.get("transactionId")
  const externalId = searchParams.get("externalId")
  const quantity = searchParams.get("quantity") || "1"
  const total = searchParams.get("total") || "19.90"
  const pixPayload = searchParams.get("pixPayload") || ""

  const [copied, setCopied] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15 * 60) // 15 minutes in seconds
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "authorized" | "failed">("pending")
  const [qrCodeUrl, setQrCodeUrl] = useState("")

  useEffect(() => {
    if (pixPayload) {
      // Gerar QR Code usando uma API de QR Code
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(pixPayload)}`
      setQrCodeUrl(qrUrl)
    }
  }, [pixPayload])

  useEffect(() => {
    if (!transactionId) return

    const checkPaymentStatus = async () => {
      try {
        const isNetlify = typeof window !== "undefined" && window.location.hostname.includes("netlify.app")
        const endpoint = isNetlify
          ? `/.netlify/functions/check-payment-status?transactionId=${transactionId}`
          : `/api/check-payment-status?transactionId=${transactionId}`

        console.log("[v0] Checking payment status with endpoint:", endpoint)

        const response = await fetch(endpoint)
        const result = await response.json()

        console.log("[v0] Payment status response:", result)

        if (result.status) {
          setPaymentStatus(result.status.toLowerCase())
        }
      } catch (error) {
        console.error("[v0] Error checking payment status:", error)
      }
    }

    // Verificar status a cada 5 segundos
    const statusInterval = setInterval(checkPaymentStatus, 5000)

    return () => clearInterval(statusInterval)
  }, [transactionId])

  useEffect(() => {
    if (paymentStatus === "authorized") return // Para o timer se pagamento aprovado

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer)
          return 0
        }
        return prevTime - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [paymentStatus])

  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixPayload)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  if (paymentStatus === "authorized") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-green-600 mb-2">Pagamento Aprovado!</h1>
          <p className="text-gray-600 mb-6">
            Seu pagamento foi processado com sucesso. Você receberá um e-mail de confirmação em breve.
          </p>
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <Link href="/">Voltar ao início</Link>
          </Button>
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
          <h1 className="text-2xl font-bold mb-2">Pagamento via PIX</h1>
          <p className="text-gray-600">Escaneie o QR Code ou copie e cole o código PIX no seu banco</p>
          {externalId && <p className="text-sm text-gray-500 mt-2">ID do pedido: {externalId}</p>}
        </div>

        {/* Timer */}
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6 text-center">
          <p className="text-orange-800 font-medium">Tempo restante para pagamento: {formatTime(timeLeft)}</p>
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

        {/* QR Code */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-8 mb-6 text-center">
          <div className="bg-white w-64 h-64 mx-auto mb-4 rounded-lg flex items-center justify-center shadow-sm">
            {qrCodeUrl ? (
              <Image
                src={qrCodeUrl || "/placeholder.svg"}
                alt="QR Code PIX"
                width={240}
                height={240}
                className="rounded"
                priority
              />
            ) : (
              <div className="w-240 h-240 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-gray-500">Carregando QR Code...</span>
              </div>
            )}
          </div>
          <p className="text-sm text-gray-600">Abra o app do seu banco e escaneie o código</p>
        </div>

        {/* PIX Code */}
        {pixPayload && (
          <div className="space-y-4">
            <h3 className="font-semibold">Ou copie e cole o código PIX:</h3>
            <div className="bg-gray-50 border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <code className="text-sm break-all pr-4 text-gray-800">{pixPayload}</code>
                <Button onClick={copyPixCode} variant="outline" size="sm" className="flex-shrink-0 bg-transparent">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copiar
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3">Como pagar com PIX:</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800 text-sm">
            <li>Abra o aplicativo do seu banco</li>
            <li>Escolha a opção PIX</li>
            <li>Escaneie o QR Code ou cole o código PIX</li>
            <li>Confirme os dados e finalize o pagamento</li>
            <li>Guarde o comprovante de pagamento</li>
          </ol>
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
