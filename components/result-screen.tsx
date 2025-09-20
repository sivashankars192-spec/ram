"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, RotateCcw, ExternalLink, LogOut } from "lucide-react"

interface ResultScreenProps {
  url: string
  isSafe: boolean
  message: string
  onCheckAnother: () => void
  onLogout: () => void
}

export function ResultScreen({ url, isSafe, message, onCheckAnother, onLogout }: ResultScreenProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className={`border-border bg-card ${isSafe ? "success-glow" : "danger-glow"}`}>
        <CardHeader className="text-center">
          <div
            className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ${
              isSafe ? "bg-success" : "bg-destructive"
            }`}
          >
            {isSafe ? (
              <CheckCircle className="w-8 h-8 text-success-foreground" />
            ) : (
              <XCircle className="w-8 h-8 text-destructive-foreground" />
            )}
          </div>
          <CardTitle className="text-2xl">{isSafe ? "Website Verified" : "Security Warning"}</CardTitle>
          <CardDescription>Analysis complete for the submitted URL</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Checked URL:
            </h4>
            <p className="text-sm font-mono break-all bg-background p-2 rounded border">{url}</p>
          </div>

          <div
            className={`p-4 rounded-lg border-l-4 ${
              isSafe
                ? "bg-success/10 border-l-success text-success-foreground"
                : "bg-destructive/10 border-l-destructive text-destructive-foreground"
            }`}
          >
            <p className="font-medium text-lg">{message}</p>
          </div>

          {!isSafe && (
            <div className="bg-warning/10 p-4 rounded-lg border border-warning/20">
              <h4 className="font-medium text-warning mb-2">Security Recommendations:</h4>
              <ul className="text-sm space-y-1 text-warning-foreground">
                <li>• Do not enter personal information on this website</li>
                <li>• Avoid making purchases or payments</li>
                <li>• Verify the official website through search engines</li>
                <li>• Report suspicious websites to authorities</li>
              </ul>
            </div>
          )}

          <div className="flex gap-3">
            <Button onClick={onCheckAnother} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              <RotateCcw className="w-4 h-4 mr-2" />
              Check Another URL
            </Button>
            <Button onClick={onLogout} variant="outline" className="flex items-center gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
