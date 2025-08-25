"use client"

import { useState } from "react"
import { FlightSearchForm } from "@/components/flight-search-form"
import { FlightResults } from "@/components/flight-results"
import { BookingFlow } from "@/components/booking-flow"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState<"search" | "results" | "booking">("search")
  const [searchData, setSearchData] = useState<any>(null)
  const [selectedFlight, setSelectedFlight] = useState<any>(null)

  const handleSearch = (data: any) => {
    setSearchData(data)
    setCurrentStep("results")
  }

  const handleFlightSelect = (flight: any) => {
    setSelectedFlight(flight)
    setCurrentStep("booking")
  }

  const handleBackToSearch = () => {
    setCurrentStep("search")
    setSearchData(null)
  }

  const handleBackToResults = () => {
    setCurrentStep("results")
    setSelectedFlight(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {currentStep === "search" && (
        <>
          <Hero />
          <div className="container mx-auto px-4 -mt-20 relative z-10">
            <FlightSearchForm onSearch={handleSearch} />
          </div>
        </>
      )}

      {currentStep === "results" && (
        <FlightResults
          searchData={searchData}
          onFlightSelect={handleFlightSelect}
          onBackToSearch={handleBackToSearch}
        />
      )}

      {currentStep === "booking" && (
        <BookingFlow flight={selectedFlight} searchData={searchData} onBackToResults={handleBackToResults} />
      )}
    </div>
  )
}
