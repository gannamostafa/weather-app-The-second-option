"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { WeatherChart } from "./WeatherChart"
import { WeatherMap } from "./WeatherMap"
import { WeatherAlerts } from "./WeatherAlerts"
import { HourlyForecast } from "./HourlyForecast"
import { Cloud, Droplets, Wind, Thermometer, Eye, Gauge, Sun, MapPin, RefreshCw } from "lucide-react"

export function WeatherDashboard() {
  const [selectedLocation, setSelectedLocation] = useState("San Francisco, CA")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    // Simulate API call
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <section id="dashboard" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-foreground">Weather Dashboard</h2>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{selectedLocation}</span>
          </div>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          variant="outline"
          className="flex items-center space-x-2 bg-transparent"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          <span>Refresh Data</span>
        </Button>
      </div>

      {/* Weather Alerts */}
      <WeatherAlerts />

      {/* Current Weather Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">22°C</div>
            <p className="text-xs text-blue-600 dark:text-blue-400">Feels like 24°C</p>
            <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">High: 26°C • Low: 18°C</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900 border-cyan-200 dark:border-cyan-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Precipitation</CardTitle>
            <Droplets className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-cyan-700 dark:text-cyan-300">15%</div>
            <p className="text-xs text-cyan-600 dark:text-cyan-400">Chance of rain</p>
            <div className="mt-2 text-xs text-cyan-600 dark:text-cyan-400">0.2mm expected</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wind</CardTitle>
            <Wind className="h-4 w-4 text-green-600 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">12 km/h</div>
            <p className="text-xs text-green-600 dark:text-green-400">From northwest</p>
            <div className="mt-2 text-xs text-green-600 dark:text-green-400">Gusts up to 18 km/h</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200 dark:border-amber-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">UV Index</CardTitle>
            <Sun className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">6</div>
            <p className="text-xs text-amber-600 dark:text-amber-400">High exposure</p>
            <div className="mt-2 text-xs text-amber-600 dark:text-amber-400">Use sun protection</div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Weather Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Visibility</p>
                <p className="text-lg font-bold text-primary">10 km</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Gauge className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Pressure</p>
                <p className="text-lg font-bold text-primary">1013 hPa</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Droplets className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Humidity</p>
                <p className="text-lg font-bold text-primary">68%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Cloud className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Cloud Cover</p>
                <p className="text-lg font-bold text-primary">45%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hourly Forecast */}
      <HourlyForecast />

      {/* Weather Charts and Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeatherChart />
        <WeatherMap />
      </div>

      {/* Extended Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>10-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                day: "Today",
                date: "Dec 9",
                high: 26,
                low: 18,
                condition: "Partly Cloudy",
                icon: Cloud,
                precipitation: 15,
              },
              { day: "Tomorrow", date: "Dec 10", high: 24, low: 16, condition: "Sunny", icon: Sun, precipitation: 5 },
              {
                day: "Wednesday",
                date: "Dec 11",
                high: 22,
                low: 14,
                condition: "Light Rain",
                icon: Droplets,
                precipitation: 80,
              },
              {
                day: "Thursday",
                date: "Dec 12",
                high: 25,
                low: 17,
                condition: "Partly Cloudy",
                icon: Cloud,
                precipitation: 20,
              },
              { day: "Friday", date: "Dec 13", high: 27, low: 19, condition: "Sunny", icon: Sun, precipitation: 0 },
              {
                day: "Saturday",
                date: "Dec 14",
                high: 23,
                low: 15,
                condition: "Cloudy",
                icon: Cloud,
                precipitation: 35,
              },
              {
                day: "Sunday",
                date: "Dec 15",
                high: 21,
                low: 13,
                condition: "Rain",
                icon: Droplets,
                precipitation: 90,
              },
            ].map((forecast, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center space-x-4">
                  <div className="w-16">
                    <p className="text-sm font-medium text-foreground">{forecast.day}</p>
                    <p className="text-xs text-muted-foreground">{forecast.date}</p>
                  </div>
                  <forecast.icon className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{forecast.condition}</p>
                    <p className="text-xs text-muted-foreground">{forecast.precipitation}% chance of rain</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{forecast.high}°</p>
                  <p className="text-xs text-muted-foreground">{forecast.low}°</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
