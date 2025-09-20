"use client"

import { useState, useEffect } from "react"
import { LoginScreen } from "@/components/login-screen"
import { UrlCheckScreen } from "@/components/url-check-screen"
import { ResultScreen } from "@/components/result-screen"

export type Screen = "login" | "urlCheck" | "result"

export interface AppState {
  currentScreen: Screen
  phoneNumber: string
  lastCheckedUrl: string
  isUrlSafe: boolean
  detectionMessage: string
}

export default function PhishingDetector() {
  const [appState, setAppState] = useState<AppState>({
    currentScreen: "login",
    phoneNumber: "",
    lastCheckedUrl: "",
    isUrlSafe: false,
    detectionMessage: "",
  })

  // Load data from localStorage on mount
  useEffect(() => {
    const savedPhone = localStorage.getItem("phishing-detector-phone")
    const savedUrl = localStorage.getItem("phishing-detector-url")

    if (savedPhone) {
      setAppState((prev) => ({
        ...prev,
        phoneNumber: savedPhone,
        currentScreen: savedUrl ? "urlCheck" : "urlCheck",
      }))
    }
  }, [])

  // Save to localStorage whenever phone or URL changes
  useEffect(() => {
    if (appState.phoneNumber) {
      localStorage.setItem("phishing-detector-phone", appState.phoneNumber)
    }
    if (appState.lastCheckedUrl) {
      localStorage.setItem("phishing-detector-url", appState.lastCheckedUrl)
    }
  }, [appState.phoneNumber, appState.lastCheckedUrl])

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState((prev) => ({ ...prev, ...updates }))
  }

  const handleLogout = () => {
    localStorage.removeItem("phishing-detector-phone")
    localStorage.removeItem("phishing-detector-url")
    setAppState({
      currentScreen: "login",
      phoneNumber: "",
      lastCheckedUrl: "",
      isUrlSafe: false,
      detectionMessage: "",
    })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Phishing Attack Detector</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Protect yourself from fraudulent e-commerce websites
          </p>
        </header>

        {appState.currentScreen === "login" && (
          <LoginScreen
            onLogin={(phone) =>
              updateAppState({
                phoneNumber: phone,
                currentScreen: "urlCheck",
              })
            }
          />
        )}

        {appState.currentScreen === "urlCheck" && (
          <UrlCheckScreen
            phoneNumber={appState.phoneNumber}
            onUrlCheck={(url, isSafe, message) =>
              updateAppState({
                lastCheckedUrl: url,
                isUrlSafe: isSafe,
                detectionMessage: message,
                currentScreen: "result",
              })
            }
            onLogout={handleLogout}
          />
        )}

        {appState.currentScreen === "result" && (
          <ResultScreen
            url={appState.lastCheckedUrl}
            isSafe={appState.isUrlSafe}
            message={appState.detectionMessage}
            onCheckAnother={() => updateAppState({ currentScreen: "urlCheck" })}
            onLogout={handleLogout}
          />
        )}
      </div>
    </div>
  )
}
