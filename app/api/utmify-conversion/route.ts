import { type NextRequest, NextResponse } from "next/server"

const UTMIFY_API_URL = "https://api.utmify.com.br/api-credentials/orders"
const UTMIFY_TOKEN = "hmIzXEVXHSy4s5ebjSSFaF04qPpmPHsKAMj2"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("[v0] Utmify conversion - dados recebidos:", body)

    const { orderId, customerData, products, totalAmount, paidAt, trackingParameters = {} } = body

    const utmifyData = {
      orderId: orderId,
      platform: "Ticky",
      paymentMethod: "pix",
      status: "paid",
      createdAt: new Date().toISOString(),
      approvedDate: paidAt || new Date().toISOString(),
      refundedAt: null,
      customer: {
        name: `${customerData.firstName || ""} ${customerData.lastName || ""}`.trim() || "Cliente Ticky",
        email: customerData.email || "cliente@ticky.com.br",
        phone: customerData.phone || null,
        document: customerData.document || null,
        country: "BR",
        ip: request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "127.0.0.1",
      },
      products: products || [
        {
          id: "pirulito-algodao-doce",
          name: "Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)",
          planId: null,
          planName: null,
          quantity: 1,
          priceInCents: Math.round(totalAmount * 100),
        },
      ],
      trackingParameters: {
        src: trackingParameters.src || null,
        sck: trackingParameters.sck || null,
        utm_source: trackingParameters.utm_source || null,
        utm_campaign: trackingParameters.utm_campaign || null,
        utm_medium: trackingParameters.utm_medium || null,
        utm_content: trackingParameters.utm_content || null,
        utm_term: trackingParameters.utm_term || null,
        xcod: trackingParameters.xcod || null,
        fbclid: trackingParameters.fbclid || null,
        gclid: trackingParameters.gclid || null,
        ttclid: trackingParameters.ttclid || null,
      },
      commission: {
        totalPriceInCents: Math.round(totalAmount * 100),
        gatewayFeeInCents: 0,
        userCommissionInCents: Math.round(totalAmount * 100),
      },
      isTest: false,
    }

    console.log("[v0] Enviando conversão para Utmify:", utmifyData)

    const response = await fetch(UTMIFY_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-token": UTMIFY_TOKEN,
      },
      body: JSON.stringify(utmifyData),
    })

    const responseText = await response.text()
    console.log("[v0] Resposta Utmify (conversion):", {
      status: response.status,
      response: responseText,
    })

    if (!response.ok) {
      throw new Error(`Utmify API Error: ${response.status} - ${responseText}`)
    }

    return NextResponse.json({
      success: true,
      message: "Conversão enviada para Utmify com sucesso",
    })
  } catch (error) {
    console.error("[v0] Erro ao enviar conversão para Utmify:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Erro ao enviar conversão para Utmify",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
