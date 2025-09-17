import React, { useState } from 'react'
import { ArrowLeft, Star, MapPin, Clock, Shield, Award } from 'lucide-react'

export function TechnicianList({ booking, onSelectTechnician, onBack }) {
  const [selectedTech, setSelectedTech] = useState(null)

  // Mock technician data
  const technicians = [
    {
      id: 1,
      name: 'Sarah Chen',
      avatar: '👩‍🔧',
      rating: 4.9,
      reviewCount: 127,
      distance: '0.8 miles',
      eta: '15 mins',
      specialties: ['iPhone', 'Samsung', 'Screen Repair'],
      certifications: ['Apple Certified', 'Samsung Certified'],
      completedJobs: 450,
      badges: ['Top Rated', 'Fast Response']
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      avatar: '👨‍🔧',
      rating: 4.8,
      reviewCount: 203,
      distance: '1.2 miles',
      eta: '22 mins',
      specialties: ['Android', 'Water Damage', 'Battery'],
      certifications: ['Google Certified', 'CompTIA A+'],
      completedJobs: 680,
      badges: ['Expert Level', 'Water Damage Specialist']
    },
    {
      id: 3,
      name: 'Emily Foster',
      avatar: '👩‍💻',
      rating: 4.7,
      reviewCount: 89,
      distance: '2.1 miles',
      eta: '28 mins',
      specialties: ['Camera Repair', 'Charging Port', 'Speaker'],
      certifications: ['OnePlus Certified'],
      completedJobs: 290,
      badges: ['Camera Expert', 'Quality Focused']
    }
  ]

  const handleSelect = (technician) => {
    setSelectedTech(technician)
    onSelectTechnician(technician)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-md mr-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-semibold">Available Technicians</h1>
          <p className="text-muted">
            {booking?.issue} repair for {booking?.deviceType} • {booking?.date} at {booking?.time}
          </p>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="font-medium">Estimated Cost: ${booking?.quote}</div>
              <div className="text-sm text-muted">
                <MapPin className="w-4 h-4 inline mr-1" />
                {booking?.location}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted">Urgency</div>
            <div className="font-medium capitalize">{booking?.urgency}</div>
          </div>
        </div>
      </div>

      {/* Technician Cards */}
      <div className="space-y-4">
        {technicians.map((tech) => (
          <div key={tech.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                  {tech.avatar}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-lg">{tech.name}</h3>
                    {tech.badges.includes('Top Rated') && (
                      <Award className="w-4 h-4 text-accent" />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted mb-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-accent fill-current mr-1" />
                      {tech.rating} ({tech.reviewCount} reviews)
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {tech.distance}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      ETA {tech.eta}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {tech.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-2 py-1 bg-blue-50 text-primary text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {tech.badges.map((badge) => (
                      <span
                        key={badge}
                        className="px-2 py-1 bg-accent bg-opacity-20 text-xs rounded-full font-medium"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end space-y-2">
                <div className="text-right">
                  <div className="text-sm text-muted">Completed Jobs</div>
                  <div className="font-semibold">{tech.completedJobs}</div>
                </div>
                <button
                  onClick={() => handleSelect(tech)}
                  className="btn btn-primary"
                >
                  Select Technician
                </button>
              </div>
            </div>
            
            {/* Certifications */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="text-sm text-muted mb-2">Certifications</div>
              <div className="flex flex-wrap gap-2">
                {tech.certifications.map((cert) => (
                  <div
                    key={cert}
                    className="flex items-center space-x-1 px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full"
                  >
                    <Shield className="w-3 h-3" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Help Section */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h4 className="font-medium text-primary mb-1">All Technicians Verified</h4>
            <p className="text-sm text-muted">
              Every technician is background-checked, certified, and insured. 
              Your repair comes with a 90-day warranty on parts and labor.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}