"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Target, Brain, Calendar, MapPin } from "lucide-react"

interface PredictionResultProps {
  prediction: {
    id: string
    location: string
    date: string
    weather: string
    confidence: number
    accuracy: number
    details: string
  }
}

export function PredictionResult({ prediction }: PredictionResultProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600"
    if (confidence >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 90) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    if (confidence >= 75) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Target className="h-5 w-5 text-primary" />
          <span>Prediction Result</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>{prediction.location}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{prediction.date}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Confidence</span>
              <Badge className={getConfidenceBadge(prediction.confidence)}>{prediction.confidence}%</Badge>
            </div>
            <Progress value={prediction.confidence} className="h-2" />
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Weather Prediction</h4>
          <p className="text-sm text-muted-foreground">{prediction.weather}</p>
        </div>

        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Analysis Details</h4>
          <p className="text-sm text-muted-foreground">{prediction.details}</p>
        </div>

        <div className="flex items-center space-x-2 pt-2">
          <Brain className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground">Powered by AI • Accuracy: {prediction.accuracy}%</span>
        </div>
      </CardContent>
    </Card>
  )
}
