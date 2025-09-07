"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Layers, Satellite, Thermometer, Wind, Droplets, Zap, Eye, RotateCcw, Maximize2 } from "lucide-react"

export function InteractiveWeatherMap() {
  const [selectedLayer, setSelectedLayer] = useState("precipitation")
  const [opacity, setOpacity] = useState([70])
  const [timeIndex, setTimeIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState({ lat: 37.7749, lng: -122.4194, name: "San Francisco, CA" })
  const [isFullscreen, setIsFullscreen] = useState(false)

  const layers = [
    { id: "precipitation", name: "Precipitation", icon: Droplets, color: "from-blue-500 to-cyan-400" },
    { id: "temperature", name: "Temperature", icon: Thermometer, color: "from-red-500 to-yellow-400" },
    { id: "wind", name: "Wind Speed", icon: Wind, color: "from-green-500 to-teal-400" },
    { id: "satellite", name: "Satellite", icon: Satellite, color: "from-gray-500 to-gray-300" },
    { id: "radar", name: "Weather Radar", icon: Zap, color: "from-purple-500 to-pink-400" },
    { id: "visibility", name: "Visibility", icon: Eye, color: "from-indigo-500 to-blue-400" },
  ]

  const timeLabels = ["Now", "1h", "2h", "3h", "6h", "12h", "24h"]

  useEffect(() => {
    let interval
    if (isAnimating) {
      interval = setInterval(() => {
        setTimeIndex((prev) => (prev + 1) % timeLabels.length)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isAnimating, timeLabels.length])

  const handleLocationClick = (lat, lng, name) => {
    setSelectedLocation({ lat, lng, name })
  }

  const weatherData = {
    precipitation: [
      { lat: 37.7749, lng: -122.4194, intensity: 0.3, label: "Light Rain" },
      { lat: 37.8044, lng: -122.2711, intensity: 0.7, label: "Moderate Rain" },
      { lat: 37.6879, lng: -122.4702, intensity: 0.1, label: "Drizzle" },
    ],
    temperature: [
      { lat: 37.7749, lng: -122.4194, value: 22, label: "22°C" },
      { lat: 37.8044, lng: -122.2711, value: 25, label: "25°C" },
      { lat: 37.6879, lng: -122.4702, value: 20, label: "20°C" },
    ],
    wind: [
      { lat: 37.7749, lng: -122.4194, speed: 15, direction: 225, label: "15 km/h SW" },
      { lat: 37.8044, lng: -122.2711, speed: 12, direction: 180, label: "12 km/h S" },
      { lat: 37.6879, lng: -122.4702, speed: 18, direction: 270, label: "18 km/h W" },
    ],
  }

  return (
    <Card className={isFullscreen ? "fixed inset-4 z-50" : ""}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Layers className="h-5 w-5 text-primary" />
            <span>Interactive Weather Map</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => setIsAnimating(!isAnimating)}>
              {isAnimating ? "Pause" : "Animate"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Layer Selection */}
        <div className="flex flex-wrap gap-2">
          {layers.map((layer) => (
            <Button
              key={layer.id}
              variant={selectedLayer === layer.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedLayer(layer.id)}
              className="flex items-center space-x-2"
            >
              <layer.icon className="h-3 w-3" />
              <span>{layer.name}</span>
            </Button>
          ))}
        </div>

        {/* Map Container */}
        <div
          className="relative bg-muted rounded-lg overflow-hidden"
          style={{ height: isFullscreen ? "calc(100vh - 200px)" : "500px" }}
        >
          {/* Base Map */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${layers.find((l) => l.id === selectedLayer)?.color} opacity-20`}
          >
            {/* Simulated map background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-100 to-gray-100 dark:from-green-900 dark:via-blue-900 dark:to-gray-900">
              {/* Grid lines to simulate map */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <defs>
                  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </div>

          {/* Weather Data Overlay */}
          <div className="absolute inset-0" style={{ opacity: opacity[0] / 100 }}>
            {weatherData[selectedLayer]?.map((point, index) => (
              <div
                key={index}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{
                  left: `${((point.lng + 122.5) / 0.5) * 100}%`,
                  top: `${((37.9 - point.lat) / 0.3) * 100}%`,
                }}
                onClick={() => handleLocationClick(point.lat, point.lng, point.label)}
              >
                {selectedLayer === "precipitation" && (
                  <div
                    className={`w-8 h-8 rounded-full bg-blue-500 animate-pulse`}
                    style={{ opacity: point.intensity }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {point.label}
                    </div>
                  </div>
                )}
                {selectedLayer === "temperature" && (
                  <div
                    className={`w-6 h-6 rounded-full ${point.value > 23 ? "bg-red-500" : point.value > 20 ? "bg-yellow-500" : "bg-blue-500"}`}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {point.label}
                    </div>
                  </div>
                )}
                {selectedLayer === "wind" && (
                  <div className="relative">
                    <Wind className="w-6 h-6 text-green-600" style={{ transform: `rotate(${point.direction}deg)` }} />
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {point.label}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Selected Location Marker */}
          <div
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
            style={{
              left: `${((selectedLocation.lng + 122.5) / 0.5) * 100}%`,
              top: `${((37.9 - selectedLocation.lat) / 0.3) * 100}%`,
            }}
          >
            <div className="relative">
              <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg animate-pulse"></div>
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded whitespace-nowrap">
                {selectedLocation.name}
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
              +
            </Button>
            <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
              -
            </Button>
            <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Time Controls */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-card/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Time: {timeLabels[timeIndex]}</span>
                <span className="text-muted-foreground">Layer: {layers.find((l) => l.id === selectedLayer)?.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">Past</span>
                <div className="flex-1 flex space-x-1">
                  {timeLabels.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 flex-1 rounded cursor-pointer transition-colors ${
                        index === timeIndex ? "bg-primary" : "bg-muted"
                      }`}
                      onClick={() => setTimeIndex(index)}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">Future</span>
              </div>
            </div>
          </div>
        </div>

        {/* Opacity Control */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Layer Opacity</label>
            <span className="text-sm text-muted-foreground">{opacity[0]}%</span>
          </div>
          <Slider value={opacity} onValueChange={setOpacity} max={100} min={0} step={10} className="w-full" />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          {selectedLayer === "precipitation" && (
            <>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-200 rounded"></div>
                <span>Light Rain</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-400 rounded"></div>
                <span>Moderate Rain</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-600 rounded"></div>
                <span>Heavy Rain</span>
              </div>
            </>
          )}
          {selectedLayer === "temperature" && (
            <>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Cold (&lt;15°C)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span>Mild (15-25°C)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span>Hot (&gt;25°C)</span>
              </div>
            </>
          )}
          {selectedLayer === "wind" && (
            <>
              <div className="flex items-center space-x-2">
                <Wind className="w-3 h-3 text-green-400" />
                <span>Light (&lt;10 km/h)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Wind className="w-3 h-3 text-green-600" />
                <span>Moderate (10-20 km/h)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Wind className="w-3 h-3 text-green-800" />
                <span>Strong (&gt;20 km/h)</span>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
