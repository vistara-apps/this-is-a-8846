import React, { useState } from 'react'
import { ArrowLeft, MapPin, Calendar, Clock, Smartphone } from 'lucide-react'

export function BookingFlow({ onComplete, onBack }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    deviceType: '',
    issue: '',
    location: '',
    date: '',
    time: '',
    urgency: 'standard'
  })

  const deviceTypes = [
    'iPhone', 'Samsung Galaxy', 'Google Pixel', 'OnePlus', 'Other Android'
  ]

  const commonIssues = [
    'Cracked Screen', 'Battery Replacement', 'Water Damage', 
    'Charging Port', 'Camera Issues', 'Speaker Problems', 'Other'
  ]

  const timeSlots = [
    '9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'
  ]

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Generate quote and complete booking
      const quote = generateQuote(formData)
      onComplete({ ...formData, quote })
    }
  }

  const generateQuote = (data) => {
    const basePrices = {
      'Cracked Screen': 120,
      'Battery Replacement': 80,
      'Water Damage': 150,
      'Charging Port': 90,
      'Camera Issues': 100,
      'Speaker Problems': 70,
      'Other': 100
    }
    
    const basePrice = basePrices[data.issue] || 100
    const urgencyMultiplier = data.urgency === 'urgent' ? 1.5 : 1
    
    return Math.round(basePrice * urgencyMultiplier)
  }

  const updateFormData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <button 
          onClick={step === 1 ? onBack : () => setStep(step - 1)}
          className="p-2 hover:bg-gray-100 rounded-md mr-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            {[1, 2, 3].map((num) => (
              <div 
                key={num}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  num <= step ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {num}
              </div>
            ))}
          </div>
          <div className="text-sm text-muted mt-2">
            Step {step} of 3
          </div>
        </div>
      </div>

      <div className="card">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">What device needs repair?</h2>
              <p className="text-muted mb-6">Tell us about your device and the issue</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Device Type</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {deviceTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => updateFormData('deviceType', type)}
                    className={`p-3 border rounded-md text-sm transition-all ${
                      formData.deviceType === type
                        ? 'border-primary bg-blue-50 text-primary'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">What's the issue?</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {commonIssues.map((issue) => (
                  <button
                    key={issue}
                    onClick={() => updateFormData('issue', issue)}
                    className={`p-3 border rounded-md text-sm transition-all ${
                      formData.issue === issue
                        ? 'border-primary bg-blue-50 text-primary'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {issue}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Where and when?</h2>
              <p className="text-muted mb-6">Choose your location and preferred time</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Location
              </label>
              <input
                type="text"
                placeholder="Enter your address or use current location"
                className="input"
                value={formData.location}
                onChange={(e) => updateFormData('location', e.target.value)}
              />
              <button className="text-primary text-sm mt-2 hover:underline">
                Use current location
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Date
                </label>
                <input
                  type="date"
                  className="input"
                  value={formData.date}
                  onChange={(e) => updateFormData('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Time
                </label>
                <select
                  className="input"
                  value={formData.time}
                  onChange={(e) => updateFormData('time', e.target.value)}
                >
                  <option value="">Select time</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Urgency</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => updateFormData('urgency', 'standard')}
                  className={`p-4 border rounded-md text-left transition-all ${
                    formData.urgency === 'standard'
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium">Standard</div>
                  <div className="text-sm text-muted">Within 24 hours</div>
                </button>
                <button
                  onClick={() => updateFormData('urgency', 'urgent')}
                  className={`p-4 border rounded-md text-left transition-all ${
                    formData.urgency === 'urgent'
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium">Urgent</div>
                  <div className="text-sm text-muted">Within 2 hours (+50%)</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Review & Confirm</h2>
              <p className="text-muted mb-6">Check your repair details and estimated cost</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-muted">Device</span>
                <span className="font-medium">{formData.deviceType}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-muted">Issue</span>
                <span className="font-medium">{formData.issue}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-muted">Location</span>
                <span className="font-medium">{formData.location}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-muted">Date & Time</span>
                <span className="font-medium">{formData.date} at {formData.time}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-muted">Urgency</span>
                <span className="font-medium capitalize">{formData.urgency}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Estimated Cost</span>
                <span className="text-primary">${generateQuote(formData)}</span>
              </div>
              <p className="text-sm text-muted mt-1">
                Final cost may vary based on parts needed
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-6">
          <div></div>
          <button
            onClick={handleNext}
            disabled={
              (step === 1 && (!formData.deviceType || !formData.issue)) ||
              (step === 2 && (!formData.location || !formData.date || !formData.time))
            }
            className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 3 ? 'Find Technicians' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}