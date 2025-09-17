import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { HomeScreen } from './components/HomeScreen'
import { BookingFlow } from './components/BookingFlow'
import { TechnicianList } from './components/TechnicianList'
import { PaymentScreen } from './components/PaymentScreen'
import { RepairTracking } from './components/RepairTracking'

function App() {
  const [currentScreen, setCurrentScreen] = useState('home')
  const [currentBooking, setCurrentBooking] = useState(null)
  const [selectedTechnician, setSelectedTechnician] = useState(null)

  const handleBookingComplete = (bookingData) => {
    setCurrentBooking(bookingData)
    setCurrentScreen('technicians')
  }

  const handleTechnicianSelect = (technician) => {
    setSelectedTechnician(technician)
    setCurrentScreen('payment')
  }

  const handlePaymentComplete = () => {
    setCurrentScreen('tracking')
  }

  const handleBackHome = () => {
    setCurrentScreen('home')
    setCurrentBooking(null)
    setSelectedTechnician(null)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onStartBooking={() => setCurrentScreen('booking')} />
      case 'booking':
        return (
          <BookingFlow
            onComplete={handleBookingComplete}
            onBack={() => setCurrentScreen('home')}
          />
        )
      case 'technicians':
        return (
          <TechnicianList
            booking={currentBooking}
            onSelectTechnician={handleTechnicianSelect}
            onBack={() => setCurrentScreen('booking')}
          />
        )
      case 'payment':
        return (
          <PaymentScreen
            booking={currentBooking}
            technician={selectedTechnician}
            onComplete={handlePaymentComplete}
            onBack={() => setCurrentScreen('technicians')}
          />
        )
      case 'tracking':
        return (
          <RepairTracking
            booking={currentBooking}
            technician={selectedTechnician}
            onComplete={handleBackHome}
          />
        )
      default:
        return <HomeScreen onStartBooking={() => setCurrentScreen('booking')} />
    }
  }

  return (
    <AppShell>
      {renderScreen()}
    </AppShell>
  )
}

export default App