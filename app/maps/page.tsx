import { InteractiveWeatherMap } from "@/components/weather/InteractiveWeatherMap"
import { MapControls } from "@/components/weather/MapControls"
import { LocationSearch } from "@/components/weather/LocationSearch"

export default function MapsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Interactive Weather Maps</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore real-time weather conditions with interactive maps featuring precipitation, temperature, wind
              patterns, and satellite imagery.
            </p>
          </div>

          <LocationSearch />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <InteractiveWeatherMap />
            </div>
            <div className="lg:col-span-1">
              <MapControls />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
