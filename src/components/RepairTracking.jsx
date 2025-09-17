import React, { useState, useEffect } from 'react'
import { Check, Clock, MapPin, Phone, MessageCircle, Star } from 'lucide-react'

export function RepairTracking({ booking, technician, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [showRating, setShowRating] = useState(false)
  const [rating, setRating] = useState(0)

  const steps = [
    {
      title: 'Booking Confirmed',
      description: 'Your repair request has been confirmed',
      completed: true
    },
    {
      title: 'Technician Assigned',
      description: `${technician?.name} has accepted your request`,
      completed: true
    },
    {
      title: 'En Route',
      description: 'Technician is traveling to your location',
      completed: currentStep >= 2
    },
    {
      title: 'Repair in Progress',
      description: 'Your device is being repaired',
      completed: currentStep >= 3
    },
    {
      title: 'Repair Complete',
      description: 'Your device has been successfully repaired',
      completed: currentStep >= 4
    }
  ]

  useEffect(() => {
    // Simulate progress updates
    const intervals = [3000, 5000, 8000, 10000]
    
    intervals.forEach((delay, index) => {
      setTimeout(() => {
        setCurrentStep(index + 2)
        if (index === 3) {
          setShowRating(true)
        }
      }, delay)
    })
  }, [])

  const handleRating = (stars) => {
    setRating(stars)
  }

  const handleComplete = () => {
    onComplete()
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold mb-2">Repair in Progress</h1>
        <p className="text-muted">
          Track your {booking?.deviceType} {booking?.issue} repair
        </p>
      </div>

      {/* Technician Info */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
              {technician?.avatar}
            </div>
            <div>
              <div className="font-semibold text-lg">{technician?.name}</div>
              <div className="text-muted">Your certified technician</div>
              <div className="flex items-center text-sm text-muted mt-1">
                <Star className="w-4 h-4 text-accent fill-current mr-1" />
                {technician?.rating} • {technician?.completedJobs} repairs completed
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="p-3 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-3 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="card mb-6">
        <h3 className="font-semibold mb-6">Repair Progress</h3>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                step.completed 
                  ? 'bg-green-100 text-green-600' 
                  : index === currentStep 
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-400'
              }`}>
                {step.completed ? (
                  <Check className="w-4 h-4" />
                ) : index === currentStep ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <div className="w-2 h-2 bg-current rounded-full"></div>
                )}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${
                  step.completed ? 'text-text' : index === currentStep ? 'text-primary' : 'text-muted'
                }`}>
                  {step.title}
                </div>
                <div className="text-sm text-muted">{step.description}</div>
                {index === currentStep && !step.completed && (
                  <div className="mt-2">
                    <div className="flex items-center text-sm text-primary">
                      <Clock className="w-4 h-4 mr-1" />
                      In progress...
                    </div>
                  </div>
                )}
              </div>
              {step.completed && (
                <div className="text-sm text-green-600 font-medium">
                  Complete
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Live Updates */}
      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Live Updates</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div className="text-sm font-medium">Repair completed successfully</div>
              <div className="text-xs text-muted">2 minutes ago</div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div className="text-sm">Screen replacement in progress</div>
              <div className="text-xs text-muted">8 minutes ago</div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div className="text-sm">Technician has arrived at your location</div>
              <div className="text-xs text-muted">15 minutes ago</div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Service Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Device</span>
            <span>{booking?.deviceType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Issue</span>
            <span>{booking?.issue}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Location</span>
            <span className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {booking?.location}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Total Cost</span>
            <span className="font-medium">${booking?.quote + Math.round(booking?.quote * 0.1)}</span>
          </div>
        </div>
      </div>

      {/* Rating Section */}
      {showRating && (
        <div className="card mb-6">
          <h3 className="font-semibold mb-4">Rate Your Experience</h3>
          <p className="text-muted text-sm mb-4">
            How was your repair experience with {technician?.name}?
          </p>
          <div className="flex items-center space-x-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRating(star)}
                className={`w-8 h-8 ${
                  star <= rating ? 'text-accent' : 'text-gray-300'
                } hover:text-accent transition-colors`}
              >
                <Star className="w-full h-full fill-current" />
              </button>
            ))}
          </div>
          <textarea
            placeholder="Leave a review for the technician (optional)"
            className="w-full p-3 border border-gray-200 rounded-md text-sm mb-4 resize-none"
            rows="3"
          ></textarea>
        </div>
      )}

      {currentStep >= 4 && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center text-green-700">
              <Check className="w-5 h-5 mr-2" />
              <span className="font-medium">Repair completed successfully!</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              Your device has been repaired and is ready to use. A 90-day warranty is now active.
            </p>
          </div>
          
          <button
            onClick={handleComplete}
            className="w-full btn btn-primary text-lg py-4"
          >
            Done
          </button>
        </div>
      )}
    </div>
  )
}