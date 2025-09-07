"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const temperatureData = [
  { time: "00:00", temp: 18, feels: 19 },
  { time: "03:00", temp: 16, feels: 17 },
  { time: "06:00", temp: 15, feels: 16 },
  { time: "09:00", temp: 19, feels: 20 },
  { time: "12:00", temp: 24, feels: 26 },
  { time: "15:00", temp: 26, feels: 28 },
  { time: "18:00", temp: 23, feels: 25 },
  { time: "21:00", temp: 20, feels: 22 },
]

const precipitationData = [
  { time: "00:00", precipitation: 0 },
  { time: "03:00", precipitation: 0 },
  { time: "06:00", precipitation: 2 },
  { time: "09:00", precipitation: 5 },
  { time: "12:00", precipitation: 15 },
  { time: "15:00", precipitation: 25 },
  { time: "18:00", precipitation: 10 },
  { time: "21:00", precipitation: 5 },
]

export function WeatherChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>24-Hour Weather Trends</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Temperature (°C)</h4>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <YAxis axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                name="Temperature"
              />
              <Line
                type="monotone"
                dataKey="feels"
                stroke="hsl(var(--secondary))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: "hsl(var(--secondary))", strokeWidth: 2, r: 4 }}
                name="Feels Like"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Precipitation Chance (%)</h4>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={precipitationData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <YAxis axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Area
                type="monotone"
                dataKey="precipitation"
                stroke="hsl(var(--chart-2))"
                fill="hsl(var(--chart-2))"
                fillOpacity={0.3}
                name="Precipitation"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
