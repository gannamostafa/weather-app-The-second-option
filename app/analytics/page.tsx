import { PredictionAnalytics } from "@/components/prediction/PredictionAnalytics"
import { ModelPerformance } from "@/components/prediction/ModelPerformance"
import { HistoricalAnalysis } from "@/components/prediction/HistoricalAnalysis"
import { PredictionInsights } from "@/components/prediction/PredictionInsights"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Prediction Analytics</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Advanced weather prediction analytics powered by AI and machine learning. Track accuracy, analyze trends,
              and get intelligent insights for better decision making.
            </p>
          </div>

          <PredictionAnalytics />
          <ModelPerformance />
          <HistoricalAnalysis />
          <PredictionInsights />
        </div>
      </div>
    </div>
  )
}
