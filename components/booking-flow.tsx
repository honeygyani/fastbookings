"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Check, CreditCard, Shield, Plane } from "lucide-react"

interface BookingFlowProps {
  flight: any
  searchData: any
  onBackToResults: () => void
}

export function BookingFlow({ flight, searchData, onBackToResults }: BookingFlowProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [passengerInfo, setPassengerInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
  })

  const steps = [
    { number: 1, title: "Passenger Details", completed: false },
    { number: 2, title: "Payment", completed: false },
    { number: 3, title: "Confirmation", completed: false },
  ]

  const handleContinue = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBooking = () => {
    // Simulate booking process
    setCurrentStep(3)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBackToResults} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Results
        </Button>

        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-8 mb-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-border text-muted-foreground"
                }`}
              >
                {currentStep > step.number ? <Check className="h-5 w-5" /> : step.number}
              </div>
              <span
                className={`ml-2 text-sm font-medium ${
                  currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 ml-4 ${currentStep > step.number ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Passenger Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={passengerInfo.firstName}
                      onChange={(e) => setPassengerInfo((prev) => ({ ...prev, firstName: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={passengerInfo.lastName}
                      onChange={(e) => setPassengerInfo((prev) => ({ ...prev, lastName: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={passengerInfo.email}
                    onChange={(e) => setPassengerInfo((prev) => ({ ...prev, email: e.target.value }))}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={passengerInfo.phone}
                    onChange={(e) => setPassengerInfo((prev) => ({ ...prev, phone: e.target.value }))}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={passengerInfo.dateOfBirth}
                    onChange={(e) => setPassengerInfo((prev) => ({ ...prev, dateOfBirth: e.target.value }))}
                    className="mt-1"
                  />
                </div>

                <Button onClick={handleContinue} className="w-full mt-6">
                  Continue to Payment
                </Button>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="mt-1" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="123" className="mt-1" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="cardName">Name on Card</Label>
                  <Input id="cardName" className="mt-1" />
                </div>

                <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-4">
                  <Shield className="h-4 w-4" />
                  <span>Your payment information is secure and encrypted</span>
                </div>

                <Button onClick={handleBooking} className="w-full mt-6">
                  Complete Booking
                </Button>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-green-600">
                  <Check className="mr-2 h-5 w-5" />
                  Booking Confirmed!
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Your flight is booked!</h3>
                  <p className="text-muted-foreground mb-4">
                    Confirmation details have been sent to your email address.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Booking Reference: <span className="font-mono font-semibold">SKY123456</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 rounded-lg p-2">
                  <Plane className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{flight?.airline}</p>
                  <p className="text-sm text-muted-foreground">{flight?.flightNumber}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Route:</span>
                  <span className="text-sm font-medium">
                    {flight?.departure.airport} → {flight?.arrival.airport}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Date:</span>
                  <span className="text-sm font-medium">
                    {searchData?.departDate && new Date(searchData.departDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Time:</span>
                  <span className="text-sm font-medium">
                    {flight?.departure.time} - {flight?.arrival.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Passengers:</span>
                  <span className="text-sm font-medium">{searchData?.passengers}</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Base fare:</span>
                  <span className="text-sm">${flight?.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Taxes & fees:</span>
                  <span className="text-sm">$45</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span className="text-lg">${flight?.price + 45}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
