// Utility functions for UTM parameter handling
export interface UTMParameters {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
  utm_term?: string
  src?: string
  sck?: string
  xcod?: string
  fbclid?: string
  gclid?: string
  ttclid?: string
}

let utmStorage: Map<string, UTMParameters>

try {
  if (typeof globalThis !== "undefined") {
    if (!(globalThis as any).utmStorage) {
      ;(globalThis as any).utmStorage = new Map()
    }
    utmStorage = (globalThis as any).utmStorage
  } else if (typeof window !== "undefined") {
    if (!(window as any).utmStorage) {
      ;(window as any).utmStorage = new Map()
    }
    utmStorage = (window as any).utmStorage
  } else {
    // Fallback for server-side rendering
    utmStorage = new Map()
  }
} catch (storageError) {
  console.error("[v0] Error initializing UTM storage:", storageError)
  utmStorage = new Map()
}

export function captureUTMParameters(): UTMParameters {
  if (typeof window === "undefined") return {}

  try {
    const urlParams = new URLSearchParams(window.location.search)
    const utmParams: UTMParameters = {}

    // Capture standard UTM parameters
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
    utmKeys.forEach((key) => {
      const value = urlParams.get(key)
      if (value) {
        utmParams[key as keyof UTMParameters] = value
      }
    })

    // Capture additional tracking parameters
    const additionalKeys = ["src", "sck", "xcod", "fbclid", "gclid", "ttclid"]
    additionalKeys.forEach((key) => {
      const value = urlParams.get(key)
      if (value) {
        utmParams[key as keyof UTMParameters] = value
      }
    })

    return utmParams
  } catch (error) {
    console.error("[v0] Error capturing UTM parameters:", error)
    return {}
  }
}

export function storeUTMParameters(transactionId: string, utmParams: UTMParameters) {
  try {
    if (!utmStorage) {
      console.warn("[v0] UTM storage not initialized, creating new Map")
      utmStorage = new Map()
    }
    utmStorage.set(transactionId, utmParams)
    console.log("[v0] UTM parameters stored for transaction:", transactionId, utmParams)
  } catch (error) {
    console.error("[v0] Error storing UTM parameters:", error)
    throw error // Re-throw to let caller handle it
  }
}

export function getUTMParameters(transactionId: string): UTMParameters {
  try {
    if (!utmStorage) {
      console.warn("[v0] UTM storage not initialized")
      return {}
    }
    const params = utmStorage.get(transactionId) || {}
    console.log("[v0] UTM parameters retrieved for transaction:", transactionId, params)
    return params
  } catch (error) {
    console.error("[v0] Error retrieving UTM parameters:", error)
    return {}
  }
}

export function clearUTMParameters(transactionId: string) {
  try {
    if (!utmStorage) {
      console.warn("[v0] UTM storage not initialized")
      return
    }
    utmStorage.delete(transactionId)
    console.log("[v0] UTM parameters cleared for transaction:", transactionId)
  } catch (error) {
    console.error("[v0] Error clearing UTM parameters:", error)
  }
}
