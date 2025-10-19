"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle } from "lucide-react"

interface PendingClaim {
  id: string
  claim: string
  reports: number
  severity: "high" | "medium" | "low"
  suggestedVerdict: string
  confidence: number
}

const mockPendingClaims: PendingClaim[] = [
  {
    id: "1",
    claim: "Eating raw garlic prevents heart disease",
    reports: 234,
    severity: "medium",
    suggestedVerdict: "misleading",
    confidence: 87,
  },
  {
    id: "2",
    claim: "Vitamin C supplements cure the common cold",
    reports: 156,
    severity: "low",
    suggestedVerdict: "misleading",
    confidence: 92,
  },
  {
    id: "3",
    claim: "Homeopathy is more effective than antibiotics",
    reports: 412,
    severity: "high",
    suggestedVerdict: "false",
    confidence: 95,
  },
]

export default function AdminPanel() {
  const [claims, setClaims] = useState(mockPendingClaims)

  const handleApprove = (id: string) => {
    setClaims(claims.filter((c) => c.id !== id))
  }

  const handleReject = (id: string) => {
    setClaims(claims.filter((c) => c.id !== id))
  }

  const severityColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-amber-100 text-amber-800",
    low: "bg-blue-100 text-blue-800",
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pending Verifications</CardTitle>
          <CardDescription>Review and approve AI-suggested verdicts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {claims.length === 0 ? (
              <p className="text-center text-slate-500 py-8">All claims have been reviewed!</p>
            ) : (
              claims.map((claim) => (
                <div key={claim.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{claim.claim}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge className={severityColors[claim.severity]}>{claim.severity}</Badge>
                        <span className="text-xs text-slate-500">{claim.reports} reports</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 rounded-lg bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-600 mb-1">AI Suggestion:</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-900">{claim.suggestedVerdict.toUpperCase()}</span>
                      <span className="text-xs text-slate-600">{claim.confidence}% confidence</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => handleApprove(claim.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => handleReject(claim.id)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>Ollama LLM and verification pipeline status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Ollama Service</span>
              <Badge className="bg-emerald-100 text-emerald-800">Connected</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Gemma 2B Model</span>
              <Badge className="bg-emerald-100 text-emerald-800">Loaded</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Verification Queue</span>
              <Badge className="bg-blue-100 text-blue-800">{claims.length} pending</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Last Sync</span>
              <span className="text-sm text-slate-900">2 minutes ago</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
