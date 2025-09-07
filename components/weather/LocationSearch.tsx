"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Navigation, Star } from "lucide-react"

export function LocationSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const [favorites, setFavorites] = useState([
    { name: "San Francisco, CA", lat: 37.7749, lng: -122.4194 },
    { name: "New York, NY", lat: 40.7128, lng: -74.006 },
    { name: "London, UK", lat: 51.5074, lng: -0.1278 },
  ])

  const handleSearch = (query) => {
    setSearchQuery(query)
    if (query.length > 2) {
      // Simulate search suggestions
      setSuggestions(
        [
          { name: "San Francisco, CA", lat: 37.7749, lng: -122.4194, type: "city" },
          { name: "Santa Monica, CA", lat: 34.0195, lng: -118.4912, type: "city" },
          { name: "Sacramento, CA", lat: 38.5816, lng: -121.4944, type: "city" },
        ].filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
      )
    } else {
      setSuggestions([])
    }
  }

  const handleLocationSelect = (location) => {
    setSearchQuery(location.name)
    setSuggestions([])
    // Here you would typically update the map center
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setSearchQuery(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
          // Update map center to current location
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-4">
          <div className="flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for a location..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />

              {/* Search Suggestions */}
              {suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-md shadow-lg z-10">
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 p-3 hover:bg-muted cursor-pointer"
                      onClick={() => handleLocationSelect(suggestion)}
                    >
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{suggestion.name}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{suggestion.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button
              variant="outline"
              onClick={getCurrentLocation}
              className="flex items-center space-x-2 bg-transparent"
            >
              <Navigation className="h-4 w-4" />
              <span className="hidden sm:inline">Current Location</span>
            </Button>
          </div>

          {/* Favorite Locations */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-2">
              <Star className="h-4 w-4 text-primary" />
              <span>Favorite Locations</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {favorites.map((favorite, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleLocationSelect(favorite)}
                  className="flex items-center space-x-1"
                >
                  <MapPin className="h-3 w-3" />
                  <span>{favorite.name}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
