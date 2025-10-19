"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function VerificationStats() {
  const stats = [
    { label: "Verified Today", value: "342", change: "+12%" },
    { label: "High Risk Detected", value: "28", change: "+5" },
    { label: "Avg Confidence", value: "94.2%", change: "+2.1%" },
    { label: "Sources Used", value: "847", change: "+23" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verification Metrics</CardTitle>
        <CardDescription>Real-time verification performance</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat, idx) => (
            <div key={idx} className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-600">{stat.label}</p>
              <div className="mt-2 flex items-baseline justify-between">
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs font-semibold text-emerald-600">{stat.change}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
