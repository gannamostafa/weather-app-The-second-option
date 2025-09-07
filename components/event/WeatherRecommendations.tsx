import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Calendar, Sun, Wind, AlertTriangle, CheckCircle } from "lucide-react"

export function WeatherRecommendations() {
  const recommendations = [
    {
      type: "optimal",
      title: "Perfect Weather Windows",
      icon: Sun,
      items: [
        {
          date: "December 16-17, 2025",
          conditions: "Sunny, 24-26°C, Light winds",
          recommendation: "Ideal for outdoor weddings, sports events, and festivals",
          confidence: 95,
        },
        {
          date: "December 20-21, 2025",
          conditions: "Partly cloudy, 22-24°C, Calm",
          recommendation: "Great for corporate events and picnics",
          confidence: 88,
        },
      ],
    },
    {
      type: "caution",
      title: "Weather Alerts",
      icon: AlertTriangle,
      items: [
        {
          date: "December 19, 2025",
          conditions: "Thunderstorms, 18°C, Strong winds",
          recommendation: "Postpone outdoor events or move indoors",
          confidence: 92,
        },
        {
          date: "December 23-24, 2025",
          conditions: "Heavy rain, 16-18°C, Moderate winds",
          recommendation: "Not suitable for outdoor activities",
          confidence: 85,
        },
      ],
    },
    {
      type: "seasonal",
      title: "Seasonal Insights",
      icon: TrendingUp,
      items: [
        {
          title: "December Weather Patterns",
          description:
            "Historically, mid-December offers the most stable weather conditions for outdoor events in your region.",
          tip: "Book venues early for December 15-18 period",
        },
        {
          title: "Holiday Season Trends",
          description: "Weather becomes more unpredictable after December 20th due to winter storm systems.",
          tip: "Consider indoor backup plans for late December events",
        },
      ],
    },
  ]

  const eventTypes = [
    {
      type: "Wedding",
      icon: Calendar,
      bestConditions: "Sunny, 20-25°C, Light winds",
      avoidConditions: "Rain, Strong winds, Extreme temperatures",
      recommendations: [
        "Schedule between 10 AM - 4 PM for best lighting",
        "Have indoor backup plan ready",
        "Consider seasonal flowers that match weather",
      ],
    },
    {
      type: "Sports Event",
      icon: Wind,
      bestConditions: "Partly cloudy, 18-28°C, Moderate winds",
      avoidConditions: "Thunderstorms, Extreme heat, Heavy rain",
      recommendations: [
        "Monitor heat index for player safety",
        "Provide adequate hydration stations",
        "Have lightning detection protocols",
      ],
    },
    {
      type: "Festival/Concert",
      icon: Sun,
      bestConditions: "Clear skies, 15-25°C, Light winds",
      avoidConditions: "Rain, Strong winds, Extreme temperatures",
      recommendations: [
        "Secure all equipment against wind",
        "Provide weather-appropriate facilities",
        "Plan crowd management for weather changes",
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {/* Weather Recommendations */}
      {recommendations.map((section, index) => (
        <Card key={index}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <section.icon
                className={`h-5 w-5 ${
                  section.type === "optimal"
                    ? "text-green-600"
                    : section.type === "caution"
                      ? "text-red-600"
                      : "text-blue-600"
                }`}
              />
              <span>{section.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {section.items.map((item, itemIndex) => (
              <div
                key={itemIndex}
                className={`p-4 rounded-lg border ${
                  section.type === "optimal"
                    ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
                    : section.type === "caution"
                      ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
                      : "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950"
                }`}
              >
                {item.date && (
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{item.date}</span>
                    </div>
                    {item.confidence && (
                      <span className="text-xs text-muted-foreground">{item.confidence}% confidence</span>
                    )}
                  </div>
                )}
                {item.title && <h4 className="font-medium text-foreground mb-2">{item.title}</h4>}
                <p className="text-sm text-muted-foreground mb-2">{item.conditions || item.description}</p>
                <p className="text-sm font-medium text-foreground">{item.recommendation || item.tip}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Event Type Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>Event Type Guidelines</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {eventTypes.map((eventType, index) => (
            <div key={index} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-2">
                <eventType.icon className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">{eventType.type}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-green-700 dark:text-green-300 mb-1">Best Conditions</h4>
                  <p className="text-sm text-muted-foreground">{eventType.bestConditions}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-red-700 dark:text-red-300 mb-1">Avoid Conditions</h4>
                  <p className="text-sm text-muted-foreground">{eventType.avoidConditions}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Recommendations</h4>
                <ul className="space-y-1">
                  {eventType.recommendations.map((rec, recIndex) => (
                    <li key={recIndex} className="text-sm text-muted-foreground flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
