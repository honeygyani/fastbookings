"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plane, Clock, Wifi, Coffee } from "lucide-react"

interface Flight {
  id: string
  airline: string
  flightNumber: string
  departure: {
    time: string
    airport: string
    city: string
  }
  arrival: {
    time: string
    airport: string
    city: string
  }
  duration: string
  price: number
  stops: number
  amenities: string[]
}

interface FlightResultsProps {
  searchData: any
  onFlightSelect: (flight: Flight) => void
  onBackToSearch: () => void
}

export function FlightResults({ searchData, onFlightSelect, onBackToSearch }: FlightResultsProps) {
  // Mock flight data
  const flights: Flight[] = [
    {
      id: "1",
      airline: "SkyLine Airways",
      flightNumber: "SL 1234",
      departure: { time: "08:30", airport: "JFK", city: "New York" },
      arrival: { time: "11:45", airport: "LAX", city: "Los Angeles" },
      duration: "5h 15m",
      price: 299,
      stops: 0,
      amenities: ["wifi", "meals", "entertainment"],
    },
    {
      id: "2",
      airline: "Premium Air",
      flightNumber: "PA 5678",
      departure: { time: "14:20", airport: "JFK", city: "New York" },
      arrival: { time: "17:55", airport: "LAX", city: "Los Angeles" },
      duration: "5h 35m",
      price: 349,
      stops: 0,
      amenities: ["wifi", "meals", "entertainment", "extra-legroom"],
    },
    {
      id: "3",
      airline: "Budget Wings",
      flightNumber: "BW 9012",
      departure: { time: "06:15", airport: "JFK", city: "New York" },
      arrival: { time: "12:30", airport: "LAX", city: "Los Angeles" },
      duration: "8h 15m",
      price: 199,
      stops: 1,
      amenities: ["wifi"],
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBackToSearch} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Search
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-[family-name:var(--font-work-sans)]">
              {searchData?.from} → {searchData?.to}
            </h1>
            <p className="text-muted-foreground">
              {searchData?.departDate && new Date(searchData.departDate).toLocaleDateString()} •{" "}
              {searchData?.passengers} passenger(s)
            </p>
          </div>
          <Badge variant="secondary" className="text-sm">
            {flights.length} flights found
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {flights.map((flight) => (
          <Card key={flight.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                {/* Flight Info */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{flight.airline}</h3>
                      <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                    </div>
                    {flight.stops === 0 && <Badge variant="secondary">Non-stop</Badge>}
                    {flight.stops > 0 && (
                      <Badge variant="outline">
                        {flight.stops} stop{flight.stops > 1 ? "s" : ""}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{flight.departure.time}</p>
                      <p className="text-sm text-muted-foreground">{flight.departure.airport}</p>
                    </div>

                    <div className="flex-1 flex items-center">
                      <div className="flex-1 border-t border-border relative">
                        <Plane className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 h-4 w-4 bg-background text-muted-foreground" />
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-2xl font-bold">{flight.arrival.time}</p>
                      <p className="text-sm text-muted-foreground">{flight.arrival.airport}</p>
                    </div>
                  </div>

                  <div className="flex items-center mt-4 space-x-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-1 h-4 w-4" />
                      {flight.duration}
                    </div>
                    <div className="flex items-center space-x-2">
                      {flight.amenities.includes("wifi") && <Wifi className="h-4 w-4 text-muted-foreground" />}
                      {flight.amenities.includes("meals") && <Coffee className="h-4 w-4 text-muted-foreground" />}
                    </div>
                  </div>
                </div>

                {/* Price and Book */}
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-end space-x-6">
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">${flight.price}</p>
                    <p className="text-sm text-muted-foreground">per person</p>
                  </div>
                  <Button size="lg" onClick={() => onFlightSelect(flight)} className="px-8">
                    Select Flight
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
