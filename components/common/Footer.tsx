import { Cloud, Github, Twitter, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Cloud className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-foreground">WeatherPredict</span>
            </div>
            <p className="text-muted-foreground text-sm">
              NASA Space Apps Challenge 2025 submission for accurate weather prediction and event planning.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Features</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Real-time Forecasts</li>
              <li>Event Planning</li>
              <li>Interactive Maps</li>
              <li>Prediction Analytics</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>API Documentation</li>
              <li>Weather Data Sources</li>
              <li>Support Center</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Connect</h3>
            <div className="flex space-x-4">
              <Github className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Mail className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 WeatherPredict. Built for NASA Space Apps Challenge.</p>
        </div>
      </div>
    </footer>
  )
}
