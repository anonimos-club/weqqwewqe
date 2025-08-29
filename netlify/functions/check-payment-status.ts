export const handler = async (event: any, context: any) => {
  // Set CORS headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json",
  }

  // Handle preflight requests
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: "",
    }
  }

  try {
    console.log("[v0] Netlify - Payment status check request:", event.queryStringParameters)

    const transactionId = event.queryStringParameters?.transactionId

    if (!transactionId) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: "Transaction ID is required",
          timestamp: new Date().toISOString(),
        }),
      }
    }

    // For mock transactions, simulate payment status progression
    if (transactionId.startsWith("mock-")) {
      const createdTime = Number.parseInt(transactionId.split("-")[1])
      const currentTime = Date.now()
      const elapsedMinutes = (currentTime - createdTime) / (1000 * 60)

      // Simulate payment completion after 2 minutes for testing
      const status = elapsedMinutes > 2 ? "PAID" : "PENDING"

      console.log("[v0] Netlify - Mock payment status:", { transactionId, status, elapsedMinutes })

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          status,
          transactionId,
          timestamp: new Date().toISOString(),
        }),
      }
    }

    // For real transactions, you would check with Genesis API here
    // But since we can't make external requests from Netlify, return pending
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        status: "PENDING",
        transactionId,
        timestamp: new Date().toISOString(),
      }),
    }
  } catch (error) {
    console.error("[v0] Netlify - Payment status check error:", error)

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      }),
    }
  }
}
