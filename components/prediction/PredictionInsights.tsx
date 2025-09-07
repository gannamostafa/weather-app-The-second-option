"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lightbulb, Brain, AlertTriangle, CheckCircle, TrendingUp, Calendar, MapPin } from "lucide-react"

export function PredictionInsights() {
  const aiInsights = [
    {
      type: "optimization",
      title: "Model Performance Optimization",
      description:
        "Temperature prediction accuracy has improved by 9% this quarter. The model performs best during stable weather patterns.",
      confidence: 94,
      impact: "high",
      actionable: true,
    },
    {
      type: "trend",
      title: "Seasonal Pattern Recognition",
      description:
        "Summer months show 15% higher prediction accuracy. Consider adjusting model weights for seasonal variations.",
      confidence: 87,
      impact: "medium",
      actionable: true,
    },
    {
      type: "alert",
      title: "Data Quality Alert",
      description:
        "Wind speed predictions show decreased accuracy in coastal regions. Additional data sources recommended.",
      confidence: 91,
      impact: "medium",
      actionable: true,
    },
    {
      type: "success",
      title: "Event Planning Success",
      description:
        "86% of planned outdoor events proceeded successfully based on our predictions, up from 78% last year.",
      confidence: 96,
      impact: "high",
      actionable: false,
    },
  ]

  const recommendations = [
    {
      category: "Model Enhancement",
      items: [
        "Integrate additional satellite data sources for improved cloud cover predictions",
        "Implement ensemble modeling for precipitation forecasts",
        "Add machine learning bias correction for temperature extremes",
      ],
    },
    {
      category: "Data Quality",
      items: [
        "Increase weather station density in coastal regions",
        "Implement real-time data validation algorithms",
        "Add redundancy for critical weather parameters",
      ],
    },
    {
      category: "User Experience",
      items: [
        "Provide confidence intervals with all predictions",
        "Add location-specific accuracy metrics",
        "Implement personalized prediction preferences",
      ],
    },
  ]

  const upcomingPredictions = [
    {
      date: "Dec 10, 2025",
      location: "San Francisco Bay Area",
      prediction: "High pressure system bringing clear skies",
      confidence: 92,
      impact: "Excellent conditions for outdoor events",
    },
    {
      date: "Dec 12, 2025",
      location: "Pacific Northwest",
      prediction: "Storm system approaching from Pacific",
      confidence: 88,
      impact: "Postpone outdoor activities after 2 PM",
    },
    {
      date: "Dec 15, 2025",
      location: "Southern California",
      prediction: "Santa Ana winds expected",
      confidence: 85,
      impact: "Fire weather conditions, high wind advisory",
    },
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "optimization":
        return <TrendingUp className="h-5 w-5 text-blue-600" />
      case "trend":
        return <Brain className="h-5 w-5 text-purple-600" />
      case "alert":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      default:
        return <Lightbulb className="h-5 w-5 text-primary" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">AI-Powered Insights</h2>
        <p className="text-muted-foreground">Intelligent analysis and recommendations for improved predictions</p>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-primary" />
            <span>Intelligent Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {aiInsights.map((insight, index) => (
            <div key={index} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  {getInsightIcon(insight.type)}
                  <div>
                    <h4 className="font-medium text-foreground">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getImpactColor(insight.impact)}>{insight.impact.toUpperCase()}</Badge>
                  <span className="text-xs text-muted-foreground">{insight.confidence}% confidence</span>
                </div>
              </div>
              {insight.actionable && (
                <div className="flex justify-end">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    View Details
                  </Button>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recommendations and Upcoming Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              <span>Recommendations</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {recommendations.map((category, index) => (
              <div key={index} className="space-y-3">
                <h4 className="font-medium text-foreground">{category.category}</h4>
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-muted-foreground flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Upcoming High-Impact Predictions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingPredictions.map((prediction, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{prediction.date}</span>
                  <Badge variant="outline">{prediction.confidence}% confidence</Badge>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span>{prediction.location}</span>
                </div>
                <p className="text-sm text-foreground">{prediction.prediction}</p>
                <p className="text-xs text-muted-foreground italic">{prediction.impact}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
