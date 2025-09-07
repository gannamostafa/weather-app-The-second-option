import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, Info } from "lucide-react"

export function WeatherAlerts() {
  const alerts = [
    {
      type: "warning",
      title: "High UV Index Alert",
      message: "UV index will reach 8 between 11 AM - 3 PM. Use sun protection.",
      icon: AlertTriangle,
    },
    {
      type: "info",
      title: "Weather Update",
      message: "Light rain expected this evening. Perfect conditions for outdoor events until 6 PM.",
      icon: Info,
    },
  ]

  if (alerts.length === 0) return null

  return (
    <div className="space-y-3">
      {alerts.map((alert, index) => (
        <Alert
          key={index}
          className={
            alert.type === "warning"
              ? "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950"
              : alert.type === "info"
                ? "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950"
                : "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
          }
        >
          <alert.icon
            className={`h-4 w-4 ${
              alert.type === "warning"
                ? "text-amber-600 dark:text-amber-400"
                : alert.type === "info"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-green-600 dark:text-green-400"
            }`}
          />
          <AlertDescription
            className={
              alert.type === "warning"
                ? "text-amber-800 dark:text-amber-200"
                : alert.type === "info"
                  ? "text-blue-800 dark:text-blue-200"
                  : "text-green-800 dark:text-green-200"
            }
          >
            <span className="font-medium">{alert.title}:</span> {alert.message}
          </AlertDescription>
        </Alert>
      ))}
    </div>
  )
}
