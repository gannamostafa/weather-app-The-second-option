"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Calendar, Cloud, Sun, Droplets } from "lucide-react"

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())

  const events = [
    { id: 1, name: "Beach Volleyball", date: 15, weather: "sunny", risk: "low" },
    { id: 2, name: "Outdoor Wedding", date: 18, weather: "cloudy", risk: "medium" },
    { id: 3, name: "Music Festival", date: 22, weather: "rainy", risk: "high" },
    { id: 4, name: "Corporate Picnic", date: 25, weather: "sunny", risk: "low" },
  ]

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1))
  }

  const getWeatherIcon = (weather) => {
    switch (weather) {
      case "sunny":
        return <Sun className="h-3 w-3 text-yellow-500" />
      case "cloudy":
        return <Cloud className="h-3 w-3 text-gray-500" />
      case "rainy":
        return <Droplets className="h-3 w-3 text-blue-500" />
      default:
        return <Sun className="h-3 w-3 text-yellow-500" />
    }
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Event Calendar</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium min-w-[120px] text-center">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </span>
              <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 mb-4">
            {dayNames.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }, (_, i) => (
              <div key={`empty-${i}`} className="p-2"></div>
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1
              const dayEvents = events.filter((event) => event.date === day)
              const isToday =
                day === new Date().getDate() &&
                currentDate.getMonth() === new Date().getMonth() &&
                currentDate.getFullYear() === new Date().getFullYear()

              return (
                <div
                  key={day}
                  className={`p-2 min-h-[60px] border border-border rounded-md ${
                    isToday ? "bg-primary/10 border-primary" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="text-sm font-medium text-foreground">{day}</div>
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className={`text-xs p-1 mt-1 rounded text-white truncate ${
                        event.risk === "low" ? "bg-green-500" : event.risk === "medium" ? "bg-yellow-500" : "bg-red-500"
                      }`}
                    >
                      <div className="flex items-center space-x-1">
                        {getWeatherIcon(event.weather)}
                        <span className="truncate">{event.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="p-3 border border-border rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground">{event.name}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    event.risk === "low"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : event.risk === "medium"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                  }`}
                >
                  {event.risk.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Dec {event.date}, 2025</span>
                {getWeatherIcon(event.weather)}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
