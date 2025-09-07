"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, Umbrella, Sun, AlertTriangle } from "lucide-react"

export function EventForm() {
  const [eventData, setEventData] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    location: "",
    duration: "",
    attendees: "",
    eventType: "",
    weatherSensitivity: "medium",
  })

  const [weatherPrediction, setWeatherPrediction] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyzeWeather = async () => {
    setIsAnalyzing(true)
    // Simulate API call
    setTimeout(() => {
      setWeatherPrediction({
        temperature: 24,
        precipitation: 15,
        wind: 12,
        conditions: "Partly Cloudy",
        riskLevel: "low",
        recommendations: [
          "Perfect conditions for outdoor activities",
          "Consider light sun protection",
          "Minimal weather-related risks",
        ],
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span>Create New Event</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Event Name *</label>
            <Input
              placeholder="Summer BBQ Party"
              value={eventData.name}
              onChange={(e) => setEventData({ ...eventData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Description</label>
            <Textarea
              placeholder="Describe your event..."
              value={eventData.description}
              onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Date *</label>
              <Input
                type="date"
                value={eventData.date}
                onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Time *</label>
              <Input
                type="time"
                value={eventData.time}
                onChange={(e) => setEventData({ ...eventData, time: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Location *</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter address or coordinates"
                className="pl-10"
                value={eventData.location}
                onChange={(e) => setEventData({ ...eventData, location: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Duration</label>
              <Select
                value={eventData.duration}
                onValueChange={(value) => setEventData({ ...eventData, duration: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2">1-2 hours</SelectItem>
                  <SelectItem value="3-4">3-4 hours</SelectItem>
                  <SelectItem value="half-day">Half day</SelectItem>
                  <SelectItem value="full-day">Full day</SelectItem>
                  <SelectItem value="multi-day">Multi-day</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Expected Attendees</label>
              <div className="relative">
                <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Number of people"
                  className="pl-10"
                  value={eventData.attendees}
                  onChange={(e) => setEventData({ ...eventData, attendees: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Event Type</label>
            <Select
              value={eventData.eventType}
              onValueChange={(value) => setEventData({ ...eventData, eventType: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="wedding">Wedding</SelectItem>
                <SelectItem value="party">Party/Celebration</SelectItem>
                <SelectItem value="sports">Sports Event</SelectItem>
                <SelectItem value="festival">Festival/Concert</SelectItem>
                <SelectItem value="corporate">Corporate Event</SelectItem>
                <SelectItem value="picnic">Picnic/BBQ</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Weather Sensitivity</label>
            <Select
              value={eventData.weatherSensitivity}
              onValueChange={(value) => setEventData({ ...eventData, weatherSensitivity: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Can proceed in most weather</SelectItem>
                <SelectItem value="medium">Medium - Some weather concerns</SelectItem>
                <SelectItem value="high">High - Very weather dependent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleAnalyzeWeather}
            disabled={!eventData.name || !eventData.date || !eventData.location || isAnalyzing}
            className="w-full"
          >
            {isAnalyzing ? "Analyzing Weather..." : "Analyze Weather & Create Event"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Umbrella className="h-5 w-5 text-primary" />
            <span>Weather Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!weatherPrediction && !isAnalyzing && (
            <div className="text-center py-8 space-y-4">
              <Sun className="h-12 w-12 mx-auto text-muted-foreground" />
              <p className="text-muted-foreground">
                Fill out the event details to get weather predictions and recommendations
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="text-center py-8 space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground">Analyzing weather patterns for your event...</p>
            </div>
          )}

          {weatherPrediction && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{weatherPrediction.temperature}°C</p>
                  <p className="text-sm text-muted-foreground">Temperature</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{weatherPrediction.precipitation}%</p>
                  <p className="text-sm text-muted-foreground">Rain Chance</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Conditions:</span>
                  <span className="text-sm text-muted-foreground">{weatherPrediction.conditions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Wind Speed:</span>
                  <span className="text-sm text-muted-foreground">{weatherPrediction.wind} km/h</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Risk Level:</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      weatherPrediction.riskLevel === "low"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : weatherPrediction.riskLevel === "medium"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                    }`}
                  >
                    {weatherPrediction.riskLevel.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Recommendations</span>
                </h4>
                <ul className="space-y-1">
                  {weatherPrediction.recommendations.map((rec, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button className="w-full">Save Event</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
