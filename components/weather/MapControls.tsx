"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Settings, Download, Share2, Bookmark, Bell } from "lucide-react"

export function MapControls() {
  const [notifications, setNotifications] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [animationSpeed, setAnimationSpeed] = useState([50])
  const [showLabels, setShowLabels] = useState(true)

  const handleExport = () => {
    // Simulate map export
    console.log("Exporting map...")
  }

  const handleShare = () => {
    // Simulate sharing functionality
    if (navigator.share) {
      navigator.share({
        title: "Weather Map",
        text: "Check out this weather map",
        url: window.location.href,
      })
    }
  }

  return (
    <div className="space-y-4">
      {/* Map Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-sm">
            <Settings className="h-4 w-4" />
            <span>Map Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Show Labels</label>
            <Switch checked={showLabels} onCheckedChange={setShowLabels} />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Auto Refresh</label>
            <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Notifications</label>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Animation Speed</label>
              <span className="text-sm text-muted-foreground">{animationSpeed[0]}%</span>
            </div>
            <Slider
              value={animationSpeed}
              onValueChange={setAnimationSpeed}
              max={100}
              min={10}
              step={10}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="w-full flex items-center space-x-2 bg-transparent"
          >
            <Download className="h-4 w-4" />
            <span>Export Map</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="w-full flex items-center space-x-2 bg-transparent"
          >
            <Share2 className="h-4 w-4" />
            <span>Share Map</span>
          </Button>

          <Button variant="outline" size="sm" className="w-full flex items-center space-x-2 bg-transparent">
            <Bookmark className="h-4 w-4" />
            <span>Save View</span>
          </Button>

          <Button variant="outline" size="sm" className="w-full flex items-center space-x-2 bg-transparent">
            <Bell className="h-4 w-4" />
            <span>Set Alert</span>
          </Button>
        </CardContent>
      </Card>

      {/* Weather Layers Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Layer Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div>
            <h4 className="font-medium text-foreground">Precipitation</h4>
            <p className="text-muted-foreground">Real-time rainfall and snow data</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground">Temperature</h4>
            <p className="text-muted-foreground">Surface temperature readings</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground">Wind Speed</h4>
            <p className="text-muted-foreground">Wind velocity and direction</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground">Satellite</h4>
            <p className="text-muted-foreground">Cloud cover imagery</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
