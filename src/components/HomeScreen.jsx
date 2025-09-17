import React from 'react'
import { MapPin, Clock, Shield, DollarSign, Smartphone, Tablet, Laptop } from 'lucide-react'

export function HomeScreen({ onStartBooking }) {
  const features = [
    {
      icon: MapPin,
      title: 'On-Location Repair',
      description: 'Get your device fixed wherever you are'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Choose a time that works for you'
    },
    {
      icon: Shield,
      title: 'Certified Technicians',
      description: 'Vetted professionals you can trust'
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'Know the cost upfront, no surprises'
    }
  ]

  const deviceTypes = [
    { icon: Smartphone, name: 'Smartphone', popular: true },
    { icon: Tablet, name: 'Tablet', popular: false },
    { icon: Laptop, name: 'Laptop', popular: false }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-text mb-4">
          Phone repair, <span className="text-primary">delivered</span>
        </h1>
        <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
          On-demand mobile repair technicians come to you. Fast, reliable, and convenient.
        </p>
        <button 
          onClick={onStartBooking}
          className="btn btn-primary text-lg px-8 py-4 rounded-xl"
        >
          Book Repair Now
        </button>
      </div>

      {/* Device Types */}
      <div className="card">
        <h2 className="text-2xl font-semibold mb-6">What needs fixing?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {deviceTypes.map((device) => {
            const IconComponent = device.icon
            return (
              <div 
                key={device.name}
                className="flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition-all cursor-pointer"
              >
                <IconComponent className="w-12 h-12 text-primary mb-3" />
                <span className="font-medium">{device.name}</span>
                {device.popular && (
                  <span className="text-xs bg-accent text-black px-2 py-1 rounded-full mt-2">
                    Most Popular
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => {
          const IconComponent = feature.icon
          return (
            <div key={feature.title} className="card text-center">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <IconComponent className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted">{feature.description}</p>
            </div>
          )
        })}
      </div>

      {/* Quick Stats */}
      <div className="bg-primary text-white rounded-xl p-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">15min</div>
            <div className="text-blue-100">Average response time</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">500+</div>
            <div className="text-blue-100">Certified technicians</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">98%</div>
            <div className="text-blue-100">Customer satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  )
}