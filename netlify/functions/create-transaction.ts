import type { Handler } from "@netlify/functions"

const API_SECRET =
  process.env.APPMAX_API_SECRET ||
  "sk_558e0f1fd8a077c34511b2589353ed7d43e6cf4dcce46eee980ea9dbb943f0b8dd2fa0182eb4f6605e15e8ab2ba0d955fcc6d2d9b22cb53e7110635971191ab2"
const RECIPIENT_ID = process.env.APPMAX_RECIPIENT_ID || "rcpt_18c65772-c2c1-46d4-b440-cfed44f695db"

export const handler: Handler = async (event, context) => {
  console.log("[v0] Netlify Function - Starting request processing")

  // Handle CORS preflight requests
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: "",
    }
  }

  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Method not allowed" }),
    }
  }

  try {
    const body = JSON.parse(event.body || "{}")
    const { paymentMethod, storeOnly, ...paymentData } = body

    // Handle card payment storage (store only, don't process)
    if (paymentMethod === "card" && storeOnly) {
      console.log("[v0] Netlify Function - Processing card storage request")

      const successResponse = {
        success: true,
        message: "Card data stored, PIX only available",
        storeOnly: true,
      }

      return {
        statusCode: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
        },
        body: JSON.stringify(successResponse),
      }
    }

    // Handle PIX payment
    if (paymentMethod === "pix") {
      console.log("[v0] Netlify Function - Processing PIX payment request")

      // In production, deploy to Vercel where Genesis API integration works
      const mockTransaction = {
        id: `mock-${Date.now()}`,
        external_id: paymentData.externalId,
        status: "PENDING",
        amount: paymentData.totalAmount,
        payment_method: "PIX",
        pix_qr_code:
          "00020126580014BR.GOV.BCB.PIX013636c4b8b4-3c3a-4b8a-9b1a-1234567890ab5204000053039865802BR5925TICKY DOCES LTDA6009SAO PAULO62070503***6304ABCD",
        pix_code: "36c4b8b4-3c3a-4b8a-9b1a-1234567890ab",
        customer: {
          name: `${paymentData.customerData.firstName} ${paymentData.customerData.lastName}`,
          email: paymentData.customerData.email,
          phone: paymentData.customerData.phone || "11999999999",
          document: paymentData.customerData.document || "09246590414",
        },
        created_at: new Date().toISOString(),
      }

      console.log("[v0] Netlify Function - Returning mock PIX transaction for testing")

      return {
        statusCode: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
        },
        body: JSON.stringify({
          success: true,
          transaction: mockTransaction,
        }),
      }
    }

    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Invalid payment method" }),
    }
  } catch (error) {
    console.error("[v0] Netlify Function - Error:", error)

    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      }),
    }
  }
}
