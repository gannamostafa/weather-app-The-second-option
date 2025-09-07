"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Cpu, Database, Gauge, CheckCircle, AlertCircle, XCircle } from "lucide-react"

export function ModelPerformance() {
  const modelMetrics = [
    { name: "Temperature", accuracy: 96, confidence: 94, samples: 2847 },
    { name: "Precipitation", accuracy: 89, confidence: 87, samples: 1923 },
    { name: "Wind Speed", accuracy: 92, confidence: 90, samples: 2156 },
    { name: "Humidity", accuracy: 94, confidence: 91, samples: 2634 },
    { name: "Pressure", accuracy: 97, confidence: 95, samples: 2789 },
  ]

  const predictionDistribution = [
    { name: "Highly Accurate", value: 68, color: "#10b981" },
    { name: "Accurate", value: 24, color: "#f59e0b" },
    { name: "Moderate", value: 6, color: "#ef4444" },
    { name: "Low Accuracy", value: 2, color: "#6b7280" },
  ]

  const systemHealth = [
    {
      component: "AI Model Engine",
      status: "healthy",
      uptime: "99.9%",
      lastUpdate: "2 min ago",
      icon: Cpu,
    },
    {
      component: "Data Pipeline",
      status: "healthy",
      uptime: "99.7%",
      lastUpdate: "5 min ago",
      icon: Database,
    },
    {
      component: "Prediction API",
      status: "warning",
      uptime: "98.2%",
      lastUpdate: "1 min ago",
      icon: Gauge,
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "error":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <CheckCircle className="h-4 w-4 text-green-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "error":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Model Performance Analysis</h2>
        <p className="text-muted-foreground">Detailed insights into AI model accuracy and system health</p>
      </div>

      {/* Model Accuracy by Weather Type */}
      <Card>
        <CardHeader>
          <CardTitle>Model Accuracy by Weather Parameter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={modelMetrics}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
                <YAxis axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Bar dataKey="accuracy" fill="hsl(var(--primary))" name="Accuracy %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="confidence" fill="hsl(var(--secondary))" name="Confidence %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {modelMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{metric.name}</span>
                    <span className="text-sm text-muted-foreground">{metric.accuracy}%</span>
                  </div>
                  <Progress value={metric.accuracy} className="h-2" />
                  <div className="text-xs text-muted-foreground">{metric.samples.toLocaleString()} samples</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prediction Distribution and System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Prediction Accuracy Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={predictionDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {predictionDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {predictionDistribution.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-muted-foreground">
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemHealth.map((system, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <system.icon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium text-foreground">{system.component}</h4>
                    <p className="text-sm text-muted-foreground">Uptime: {system.uptime}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(system.status)}
                    <Badge className={getStatusColor(system.status)}>{system.status.toUpperCase()}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{system.lastUpdate}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
