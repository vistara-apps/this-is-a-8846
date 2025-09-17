import React, { useState } from 'react'
import { ArrowLeft, CreditCard, Lock, Check, Star, MapPin } from 'lucide-react'

export function PaymentScreen({ booking, technician, onComplete, onBack }) {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [processingPayment, setProcessingPayment] = useState(false)

  const handlePayment = async () => {
    setProcessingPayment(true)
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setProcessingPayment(false)
    onComplete()
  }

  const serviceFee = Math.round(booking.quote * 0.1)
  const total = booking.quote + serviceFee

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-md mr-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-semibold">Confirm & Pay</h1>
          <p className="text-muted">Review your booking and complete payment</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Summary */}
        <div className="space-y-6">
          {/* Technician Info */}
          <div className="card">
            <h3 className="font-semibold mb-4">Your Technician</h3>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                {technician?.avatar}
              </div>
              <div>
                <div className="font-medium">{technician?.name}</div>
                <div className="flex items-center text-sm text-muted">
                  <Star className="w-4 h-4 text-accent fill-current mr-1" />
                  {technician?.rating} • {technician?.reviewCount} reviews
                </div>
                <div className="flex items-center text-sm text-muted">
                  <MapPin className="w-4 h-4 mr-1" />
                  {technician?.distance} away • ETA {technician?.eta}
                </div>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="card">
            <h3 className="font-semibold mb-4">Service Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted">Device</span>
                <span>{booking?.deviceType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Issue</span>
                <span>{booking?.issue}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Date & Time</span>
                <span>{booking?.date} at {booking?.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Location</span>
                <span className="text-right">{booking?.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Urgency</span>
                <span className="capitalize">{booking?.urgency}</span>
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="card">
            <h3 className="font-semibold mb-4">Price Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Repair Service</span>
                <span>${booking?.quote}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Service Fee</span>
                <span>${serviceFee}</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <div className="flex items-center text-green-700">
                <Check className="w-4 h-4 mr-2" />
                <span className="text-sm">90-day warranty included</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Payment Method</h3>
            
            <div className="space-y-3 mb-6">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-primary"
                />
                <CreditCard className="w-5 h-5 text-muted" />
                <span>Credit/Debit Card</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="paypal"
                  checked={paymentMethod === 'paypal'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-primary"
                />
                <div className="w-5 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                  P
                </div>
                <span>PayPal</span>
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="input"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="input"
                  />
                </div>
              </div>
            )}

            <div className="mt-6 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center text-primary">
                <Lock className="w-4 h-4 mr-2" />
                <span className="text-sm">Your payment is secure and encrypted</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-4">Important Notes</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>• Payment will be charged after successful repair completion</li>
              <li>• If repair cannot be completed, you'll only pay a diagnostic fee</li>
              <li>• All repairs come with a 90-day warranty</li>
              <li>• You can cancel up to 1 hour before scheduled time</li>
            </ul>
          </div>

          <button
            onClick={handlePayment}
            disabled={processingPayment}
            className="w-full btn btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processingPayment ? (
              <span className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing Payment...
              </span>
            ) : (
              `Confirm & Pay $${total}`
            )}
          </button>
        </div>
      </div>
    </div>
  )
}