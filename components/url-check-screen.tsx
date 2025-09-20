"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Globe, User, LogOut } from "lucide-react"

interface UrlCheckScreenProps {
  phoneNumber: string
  onUrlCheck: (url: string, isSafe: boolean, message: string) => void
  onLogout: () => void
}

export function UrlCheckScreen({ phoneNumber, onUrlCheck, onLogout }: UrlCheckScreenProps) {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")
  const [isChecking, setIsChecking] = useState(false)

  // Trusted e-commerce domains
  const trustedDomains = [
    "amazon.in",
    "amazon.com",
    "flipkart.com",
    "myntra.com",
    "ajio.com",
    "nykaa.com",
    "bigbasket.com",
    "grofers.com",
    "snapdeal.com",
    "paytmmall.com",
    "shopclues.com",
    "jabong.com",
    "ebay.in",
    "ebay.com",
    "walmart.com",
    "target.com",
  ]

  // Suspicious patterns
  const suspiciousPatterns = [
    /amaz0n|amazom|amazone/i,
    /flipkart\.co\.in|flipkart\.net/i,
    /myntra\.co\.in|myntra\.net/i,
    /secure-|login-|verify-|update-/i,
    /\.tk$|\.ml$|\.ga$|\.cf$/i,
    /[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/,
    /-com\.|\.com-/i,
  ]

  const validateUrl = (inputUrl: string): boolean => {
    try {
      new URL(inputUrl.startsWith("http") ? inputUrl : `https://${inputUrl}`)
      return true
    } catch {
      return false
    }
  }

  const analyzeUrl = (inputUrl: string): { isSafe: boolean; message: string } => {
    const normalizedUrl = inputUrl.toLowerCase()

    // Check for trusted domains
    const domain = normalizedUrl.replace(/^https?:\/\//, "").split("/")[0]
    const isOnTrustedList = trustedDomains.some((trusted) => domain === trusted || domain === `www.${trusted}`)

    if (isOnTrustedList) {
      return {
        isSafe: true,
        message: "This is an original website link. No suspicious activity detected.",
      }
    }

    // Check for suspicious patterns
    const hasSuspiciousPattern = suspiciousPatterns.some((pattern) => pattern.test(normalizedUrl))

    if (hasSuspiciousPattern) {
      return {
        isSafe: false,
        message: "This website link is fake or suspicious. Please be cautious!",
      }
    }

    // Unknown domain - treat as potentially suspicious
    return {
      isSafe: false,
      message: "This website is not in our trusted list. Please verify before proceeding.",
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!url.trim()) {
      setError("Please enter a URL to check")
      return
    }

    if (!validateUrl(url)) {
      setError("Please enter a valid URL (e.g., amazon.com or https://amazon.com)")
      return
    }

    setError("")
    setIsChecking(true)

    // Simulate analysis delay for better UX
    setTimeout(() => {
      const result = analyzeUrl(url)
      setIsChecking(false)
      onUrlCheck(url, result.isSafe, result.message)
    }, 1500)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="cyber-glow border-border bg-card">
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Logged in as</p>
                <p className="font-medium">+91 {phoneNumber}</p>
              </div>
            </div>
            <Button onClick={onLogout} variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
          <CardTitle className="text-2xl">URL Security Check</CardTitle>
          <CardDescription>Enter the e-commerce website URL you want to verify for phishing attempts</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="url" className="text-sm font-medium">
                Website URL
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  id="url"
                  type="url"
                  placeholder="Enter URL (e.g., amazon.com)"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value)
                    setError("")
                  }}
                  className="pl-10 bg-input border-border"
                  disabled={isChecking}
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Trusted E-commerce Sites:</h4>
              <p className="text-sm text-muted-foreground">
                Amazon, Flipkart, Myntra, Ajio, Nykaa, BigBasket, and other verified retailers
              </p>
              <Button
                type="submit"
                className="w-full bg-white text-green-800 hover:bg-gray-100 font-semibold mt-4"
                disabled={isChecking || !url.trim()}
              >
                {isChecking ? (
                  <>
                    <Search className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing URL Security...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Check URL Security
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
