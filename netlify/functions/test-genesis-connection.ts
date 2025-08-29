import type { Handler } from "@netlify/functions"

export const handler: Handler = async (event, context) => {
  console.log("[v0] Testing Genesis API connectivity from Netlify")

  // CORS headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json",
  }

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" }
  }

  try {
    // Test basic connectivity to Genesis API
    const testUrl = "https://api.genesis.app/v1/health"
    console.log("[v0] Testing connection to:", testUrl)

    const response = await fetch(testUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Netlify-Function/1.0",
        Accept: "application/json",
      },
    })

    console.log("[v0] Response status:", response.status)
    console.log("[v0] Response headers:", Object.fromEntries(response.headers.entries()))

    const responseText = await response.text()
    console.log("[v0] Response body:", responseText)

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        testUrl,
        status: response.status,
        responseHeaders: Object.fromEntries(response.headers.entries()),
        responseBody: responseText,
        timestamp: new Date().toISOString(),
      }),
    }
  } catch (error) {
    console.error("[v0] Genesis API connectivity test failed:", error)

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: error.message,
        errorType: error.constructor.name,
        stack: error.stack,
        timestamp: new Date().toISOString(),
      }),
    }
  }
}
