"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingRumors } from "./trending-rumors"
import { VerificationStats } from "./verification-stats"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalVerified: 1247,
    trueCount: 342,
    falseCount: 589,
    misleadingCount: 316,
    avgVerificationTime: "2.3s",
  })

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Total Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.totalVerified}</div>
            <p className="text-xs text-slate-500 mt-1">claims checked</p>
          </CardContent>
        </Card>

        <Card className="border-emerald-200 bg-emerald-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-emerald-700">True</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-900">{stats.trueCount}</div>
            <p className="text-xs text-emerald-600 mt-1">
              {((stats.trueCount / stats.totalVerified) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-red-700">False</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{stats.falseCount}</div>
            <p className="text-xs text-red-600 mt-1">{((stats.falseCount / stats.totalVerified) * 100).toFixed(1)}%</p>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-amber-700">Misleading</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-900">{stats.misleadingCount}</div>
            <p className="text-xs text-amber-600 mt-1">
              {((stats.misleadingCount / stats.totalVerified) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Avg Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.avgVerificationTime}</div>
            <p className="text-xs text-slate-500 mt-1">per claim</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <TrendingRumors />
        <VerificationStats />
      </div>
    </div>
  )
}
