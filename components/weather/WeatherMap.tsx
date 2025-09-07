"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Layers, Satellite, Cloud } from "lucide-react"
import { useState } from "react"

export function WeatherMap() {
  const [selectedLayer, setSelectedLayer] = useState("precipitation")

  const layers = [
    { id: "precipitation", name: "Precipitation", icon: Cloud },
    { id: "temperature", name: "Temperature", icon: MapPin },
    { id: "satellite", name: "Satellite", icon: Satellite },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Interactive Weather Map</span>
          <Layers className="h-4 w-4 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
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

        <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: "300px" }}>
          {/* Placeholder for interactive map */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900">
            <div className="text-center space-y-2">
              <MapPin className="h-12 w-12 mx-auto text-primary" />
              <p className="text-sm font-medium text-foreground">Interactive Map</p>
              <p className="text-xs text-muted-foreground">
                Showing {layers.find((l) => l.id === selectedLayer)?.name} layer
              </p>
            </div>
          </div>

          {/* Map controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
              +
            </Button>
            <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
              -
            </Button>
          </div>

          {/* Location marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg animate-pulse"></div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          Click and drag to explore • Zoom with mouse wheel • Tap layers to switch views
        </div>
      </CardContent>
    </Card>
  )
}
