"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, ArrowLeftRight, Search } from "lucide-react"
import { format } from "date-fns"

interface SearchFormData {
  from: string
  to: string
  departDate: Date | undefined
  returnDate: Date | undefined
  passengers: string
  tripType: string
}

interface FlightSearchFormProps {
  onSearch: (data: SearchFormData) => void
}

export function FlightSearchForm({ onSearch }: FlightSearchFormProps) {
  const [formData, setFormData] = useState<SearchFormData>({
    from: "",
    to: "",
    departDate: undefined,
    returnDate: undefined,
    passengers: "1",
    tripType: "roundtrip",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.from && formData.to && formData.departDate) {
      onSearch(formData)
    }
  }

  const swapCities = () => {
    setFormData((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }))
  }

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-xl">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Trip Type Selection */}
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tripType"
                value="roundtrip"
                checked={formData.tripType === "roundtrip"}
                onChange={(e) => setFormData((prev) => ({ ...prev, tripType: e.target.value }))}
                className="text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium">Round Trip</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tripType"
                value="oneway"
                checked={formData.tripType === "oneway"}
                onChange={(e) => setFormData((prev) => ({ ...prev, tripType: e.target.value }))}
                className="text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium">One Way</span>
            </label>
          </div>

          {/* Origin and Destination */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-2">
              <Label htmlFor="from">From</Label>
              <Input
                id="from"
                placeholder="New York (NYC)"
                value={formData.from}
                onChange={(e) => setFormData((prev) => ({ ...prev, from: e.target.value }))}
                className="mt-1"
              />
            </div>

            <div className="flex justify-center">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={swapCities}
                className="rounded-full bg-transparent"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="to">To</Label>
              <Input
                id="to"
                placeholder="Los Angeles (LAX)"
                value={formData.to}
                onChange={(e) => setFormData((prev) => ({ ...prev, to: e.target.value }))}
                className="mt-1"
              />
            </div>
          </div>

          {/* Dates and Passengers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Departure Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal mt-1 bg-transparent">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.departDate ? format(formData.departDate, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.departDate}
                    onSelect={(date) => setFormData((prev) => ({ ...prev, departDate: date }))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {formData.tripType === "roundtrip" && (
              <div>
                <Label>Return Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal mt-1 bg-transparent"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.returnDate ? format(formData.returnDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.returnDate}
                      onSelect={(date) => setFormData((prev) => ({ ...prev, returnDate: date }))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}

            <div>
              <Label htmlFor="passengers">Passengers</Label>
              <Select
                value={formData.passengers}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, passengers: value }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Passenger</SelectItem>
                  <SelectItem value="2">2 Passengers</SelectItem>
                  <SelectItem value="3">3 Passengers</SelectItem>
                  <SelectItem value="4">4 Passengers</SelectItem>
                  <SelectItem value="5">5+ Passengers</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full md:w-auto px-8">
            <Search className="mr-2 h-5 w-5" />
            Search Flights
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
