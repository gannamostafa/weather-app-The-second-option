"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar } from "recharts"
import { Calendar, TrendingUp, Download } from "lucide-react"
import { useState } from "react"

export function HistoricalAnalysis() {
  const [analysisType, setAnalysisType] = useState("accuracy")
  const [timeframe, setTimeframe] = useState("monthly")

  const monthlyData = [
    { month: "Jan", accuracy: 89, predictions: 3420, events: 45 },
    { month: "Feb", accuracy: 91, predictions: 3180, events: 38 },
    { month: "Mar", accuracy: 88, predictions: 3650, events: 52 },
    { month: "Apr", accuracy: 93, predictions: 3890, events: 61 },
    { month: "May", accuracy: 95, predictions: 4120, events: 68 },
    { month: "Jun", accuracy: 92, predictions: 4350, events: 74 },
    { month: "Jul", accuracy: 94, predictions: 4580, events: 82 },
    { month: "Aug", accuracy: 96, predictions: 4420, events: 79 },
    { month: "Sep", accuracy: 93, predictions: 4180, events: 71 },
    { month: "Oct", accuracy: 91, predictions: 3950, events: 63 },
    { month: "Nov", accuracy: 89, predictions: 3720, events: 55 },
    { month: "Dec", accuracy: 92, predictions: 3580, events: 48 },
  ]

  const seasonalTrends = [
    { season: "Spring", avgAccuracy: 92, totalPredictions: 11660, successfulEvents: 181 },
    { season: "Summer", avgAccuracy: 94, totalPredictions: 13350, successfulEvents: 235 },
    { season: "Fall", avgAccuracy: 91, totalPredictions: 11850, successfulEvents: 189 },
    { season: "Winter", avgAccuracy: 90, totalPredictions: 10280, successfulEvents: 146 },
  ]

  const improvementMetrics = [
    {
      metric: "Temperature Predictions",
      baseline: 87,
      current: 96,
      improvement: "+9%",
      trend: "up",
    },
    {
      metric: "Precipitation Accuracy",
      baseline: 82,
      current: 89,
      improvement: "+7%",
      trend: "up",
    },
    {
      metric: "Wind Speed Predictions",
      baseline: 85,
      current: 92,
      improvement: "+7%",
      trend: "up",
    },
    {
      metric: "Event Success Rate",
      baseline: 78,
      current: 86,
      improvement: "+8%",
      trend: "up",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Historical Analysis</h2>
          <p className="text-muted-foreground">Long-term trends and performance improvements over time</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={analysisType} onValueChange={setAnalysisType}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="accuracy">Accuracy</SelectItem>
              <SelectItem value="volume">Volume</SelectItem>
              <SelectItem value="events">Events</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Monthly Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span>Monthly Performance Trends</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <YAxis yAxisId="left" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <YAxis
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                className="text-xs text-muted-foreground"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Bar yAxisId="right" dataKey="predictions" fill="hsl(var(--muted))" name="Predictions" opacity={0.3} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="accuracy"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 5 }}
                name="Accuracy %"
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="events"
                stroke="hsl(var(--secondary))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: "hsl(var(--secondary))", strokeWidth: 2, r: 4 }}
                name="Successful Events"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Seasonal Analysis and Improvements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Seasonal Performance Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {seasonalTrends.map((season, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{season.season}</span>
                  <span className="text-sm text-muted-foreground">{season.avgAccuracy}% accuracy</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${season.avgAccuracy}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{season.totalPredictions.toLocaleString()} predictions</span>
                  <span>{season.successfulEvents} successful events</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Year-over-Year Improvements</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {improvementMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <h4 className="font-medium text-foreground">{metric.metric}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-muted-foreground">From {metric.baseline}%</span>
                    <span className="text-sm text-muted-foreground">→</span>
                    <span className="text-sm font-medium text-foreground">{metric.current}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">{metric.improvement}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
