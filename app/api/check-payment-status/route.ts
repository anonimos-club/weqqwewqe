import { type NextRequest, NextResponse } from "next/server"

const API_SECRET =
  process.env.APPMAX_API_SECRET ||
  "sk_558e0f1fd8a077c34511b2589353ed7d43e6cf4dcce46eee980ea9dbb943f0b8dd2fa0182eb4f6605e15e8ab2ba0d955fcc6d2d9b22cb53e7110635971191ab2"
const API_BASE_URL = "https://api.genesys.finance"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const transactionId = searchParams.get("transactionId")

    if (!transactionId) {
      return NextResponse.json({ error: "Transaction ID is required" }, { status: 400 })
    }

    console.log("[v0] Checking payment status for:", transactionId)
    console.log("[v0] Using API Secret:", API_SECRET ? "Present" : "Missing")

    const response = await fetch(`${API_BASE_URL}/v1/transactions/${transactionId}`, {
      method: "GET",
      headers: {
        "api-secret": API_SECRET,
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] API Error:", response.status, errorText)
      throw new Error(`API Error: ${response.status} - ${errorText}`)
    }

    const transaction = await response.json()
    console.log("[v0] Payment status response:", transaction)

    return NextResponse.json({
      success: true,
      status: transaction.status,
      transaction,
    })
  } catch (error) {
    console.error("[v0] Error checking payment status:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to check payment status",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
