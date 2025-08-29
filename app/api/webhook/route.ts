import { type NextRequest, NextResponse } from "next/server"
import { getUTMParameters, clearUTMParameters } from "@/lib/utm-utils"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    console.log("[v0] Webhook received:", body)

    const { id, external_id, status, total_amount, payment_method } = body

    switch (status) {
      case "AUTHORIZED":
      case "PAID":
      case "APPROVED":
        console.log("[v0] Payment authorized for transaction:", external_id)

        const utmParams = getUTMParameters(id)

        try {
          await fetch(`${request.nextUrl.origin}/api/utmify-conversion`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              orderId: id,
              customerData: {
                firstName: "Cliente",
                lastName: "Ticky",
                email: "cliente@ticky.com.br",
              },
              totalAmount: total_amount,
              paidAt: new Date().toISOString(),
              trackingParameters: utmParams,
            }),
          })

          clearUTMParameters(id)
        } catch (utmifyError) {
          console.error("[v0] Error sending conversion to Utmify:", utmifyError)
        }
        break
      case "PENDING":
        console.log("[v0] Payment pending for transaction:", external_id)
        break
      case "FAILED":
        console.log("[v0] Payment failed for transaction:", external_id)
        clearUTMParameters(id)
        break
      default:
        console.log("[v0] Unknown status:", status)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
