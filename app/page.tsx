import { Header } from "@/components/common/Header"
import { WeatherDashboard } from "@/components/weather/WeatherDashboard"
import { EventPlanning } from "@/components/event/EventPlanning"
import { Footer } from "@/components/common/Footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <section className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">Will It Rain On My Parade?</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive weather prediction for your outdoor events and activities. Plan with confidence using
            real-time forecasts and intelligent analytics.
          </p>
        </section>

        <WeatherDashboard />
        <EventPlanning />
      </main>
      <Footer />
    </div>
  )
}
