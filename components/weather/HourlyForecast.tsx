import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Sun, Droplets, Wind } from "lucide-react"

export function HourlyForecast() {
  const hourlyData = [
    { time: "Now", temp: 22, condition: "Partly Cloudy", icon: Cloud, precipitation: 15, wind: 12 },
    { time: "1 PM", temp: 24, condition: "Sunny", icon: Sun, precipitation: 5, wind: 10 },
    { time: "2 PM", temp: 26, condition: "Sunny", icon: Sun, precipitation: 0, wind: 8 },
    { time: "3 PM", temp: 25, condition: "Partly Cloudy", icon: Cloud, precipitation: 10, wind: 15 },
    { time: "4 PM", temp: 23, condition: "Light Rain", icon: Droplets, precipitation: 60, wind: 18 },
    { time: "5 PM", temp: 21, condition: "Rain", icon: Droplets, precipitation: 80, wind: 20 },
    { time: "6 PM", temp: 20, condition: "Cloudy", icon: Cloud, precipitation: 30, wind: 16 },
    { time: "7 PM", temp: 19, condition: "Partly Cloudy", icon: Cloud, precipitation: 15, wind: 12 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hourly Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {hourlyData.map((hour, index) => (
            <div key={index} className="flex-shrink-0 text-center space-y-2 p-3 rounded-lg bg-muted/50 min-w-[80px]">
              <p className="text-xs font-medium text-foreground">{hour.time}</p>
              <hour.icon className="h-6 w-6 mx-auto text-primary" />
              <p className="text-sm font-bold text-foreground">{hour.temp}°</p>
              <div className="space-y-1">
                <div className="flex items-center justify-center space-x-1">
                  <Droplets className="h-3 w-3 text-blue-500" />
                  <span className="text-xs text-muted-foreground">{hour.precipitation}%</span>
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <Wind className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-muted-foreground">{hour.wind}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
