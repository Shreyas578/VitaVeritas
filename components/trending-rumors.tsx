"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mockRumors = [
  {
    id: 1,
    claim: "Drinking lemon water cures cancer",
    severity: "high",
    verdict: "false",
    reports: 2847,
    region: "India",
  },
  {
    id: 2,
    claim: "Vaccines cause autism",
    severity: "high",
    verdict: "false",
    reports: 1923,
    region: "Global",
  },
  {
    id: 3,
    claim: "Turmeric milk boosts immunity",
    severity: "low",
    verdict: "misleading",
    reports: 1456,
    region: "India",
  },
  {
    id: 4,
    claim: "Garlic prevents COVID-19",
    severity: "medium",
    verdict: "false",
    reports: 892,
    region: "Global",
  },
  {
    id: 5,
    claim: "Drinking water after meals causes weight gain",
    severity: "low",
    verdict: "false",
    reports: 654,
    region: "India",
  },
]

const severityColors = {
  high: "bg-red-100 text-red-800",
  medium: "bg-amber-100 text-amber-800",
  low: "bg-blue-100 text-blue-800",
}

const verdictColors = {
  true: "bg-emerald-100 text-emerald-800",
  false: "bg-red-100 text-red-800",
  misleading: "bg-amber-100 text-amber-800",
}

export function TrendingRumors() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Trending Rumors</CardTitle>
        <CardDescription>Most reported health claims in the last 24 hours</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockRumors.map((rumor) => (
            <div
              key={rumor.id}
              className="flex items-start justify-between rounded-lg border border-slate-200 p-4 hover:bg-slate-50 transition"
            >
              <div className="flex-1">
                <p className="font-medium text-slate-900">{rumor.claim}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge className={severityColors[rumor.severity as keyof typeof severityColors]}>
                    {rumor.severity}
                  </Badge>
                  <Badge className={verdictColors[rumor.verdict as keyof typeof verdictColors]}>{rumor.verdict}</Badge>
                  <span className="text-xs text-slate-500">{rumor.reports.toLocaleString()} reports</span>
                </div>
              </div>
              <div className="ml-4 text-right">
                <p className="text-xs font-semibold text-slate-600">{rumor.region}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
