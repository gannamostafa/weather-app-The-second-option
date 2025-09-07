"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EventForm } from "./EventForm"
import { EventCalendar } from "./EventCalendar"
import { EventList } from "./EventList"
import { WeatherRecommendations } from "./WeatherRecommendations"
import { Calendar, Plus, List, TrendingUp } from "lucide-react"

export function EventPlanning() {
  const [activeTab, setActiveTab] = useState("create")

  return (
    <section id="events" className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Event Planning System</h2>
        <p className="text-muted-foreground">
          Plan your outdoor events with confidence using AI-powered weather predictions and risk assessment
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="create" className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Event</span>
          </TabsTrigger>
          <TabsTrigger value="calendar" className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Calendar</span>
          </TabsTrigger>
          <TabsTrigger value="events" className="flex items-center space-x-2">
            <List className="h-4 w-4" />
            <span>My Events</span>
          </TabsTrigger>
          <TabsTrigger value="recommendations" className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Recommendations</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          <EventForm />
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          <EventCalendar />
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <EventList />
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <WeatherRecommendations />
        </TabsContent>
      </Tabs>
    </section>
  )
}
