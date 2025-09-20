"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Phone } from "lucide-react"

interface LoginScreenProps {
  onLogin: (phoneNumber: string) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [error, setError] = useState("")

  const validatePhoneNumber = (phone: string): boolean => {
    const phoneRegex = /^[0-9]{10}$/
    return phoneRegex.test(phone.replace(/\D/g, ""))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanPhone = phoneNumber.replace(/\D/g, "")

    if (!validatePhoneNumber(cleanPhone)) {
      setError("Please enter a valid 10-digit mobile number")
      return
    }

    setError("")
    onLogin(cleanPhone)
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 10) {
      setPhoneNumber(value)
      setError("")
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card className="cyber-glow border-border bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-red-900/20 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-white">Secure Access</CardTitle>
          <CardDescription className="text-gray-300">
            Enter your mobile number to access the phishing detector
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-white">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter 10-digit number"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  maxLength={10}
                />
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600"
              disabled={phoneNumber.length !== 10}
            >
              Continue to Security Check
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
