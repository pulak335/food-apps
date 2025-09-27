'use client'

import React, { useState } from 'react'
import { X, Calendar, Clock, Users, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import Button from '../ui/Button'

const BookingModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate booking submission
    setTimeout(() => {
      setIsSubmitted(true)
    }, 1000)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      specialRequests: ''
    })
    setIsSubmitted(false)
    setCurrentStep(1)
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
              <Calendar className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-coffee-900">Book a Table</h2>
              <p className="text-coffee-600">Reserve your spot at Brew & Bean</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-coffee-600" />
          </button>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6">
            {/* Step Indicator */}
            <div className="flex items-center justify-center mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step <= currentStep 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-cream-200 text-coffee-600'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step < currentStep ? 'bg-orange-600' : 'bg-cream-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Contact Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-coffee-900 mb-4">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-coffee-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-coffee-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-coffee-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Reservation Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-coffee-900 mb-4">Reservation Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-coffee-700 mb-2">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-coffee-700 mb-2">
                      <Clock className="h-4 w-4 inline mr-1" />
                      Time *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-coffee-700 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Number of Guests *
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-coffee-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Any special dietary requirements, celebrations, or preferences..."
                  />
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-coffee-900 mb-4">Confirm Your Reservation</h3>
                
                <div className="bg-cream-50 rounded-lg p-6 space-y-4">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-coffee-600 mr-3" />
                    <div>
                      <div className="font-semibold text-coffee-900">Brew & Bean</div>
                      <div className="text-coffee-600">123 Coffee Street, City, State 12345</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-coffee-600">Date & Time</div>
                      <div className="font-semibold text-coffee-900">
                        {formData.date} at {formData.time}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-coffee-600">Guests</div>
                      <div className="font-semibold text-coffee-900">
                        {formData.guests} {formData.guests === 1 ? 'Guest' : 'Guests'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-coffee-600">Contact</div>
                      <div className="font-semibold text-coffee-900">{formData.name}</div>
                      <div className="text-coffee-600">{formData.email}</div>
                      <div className="text-coffee-600">{formData.phone}</div>
                    </div>
                    {formData.specialRequests && (
                      <div>
                        <div className="text-sm text-coffee-600">Special Requests</div>
                        <div className="font-semibold text-coffee-900">{formData.specialRequests}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="w-5 h-5 bg-orange-200 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    </div>
                    <div className="text-sm text-orange-800">
                      <div className="font-semibold mb-1">Important Notes:</div>
                      <ul className="space-y-1 text-orange-700">
                        <li>• Please arrive 5 minutes before your reservation time</li>
                        <li>• We hold reservations for 15 minutes past the scheduled time</li>
                        <li>• Cancellations must be made at least 2 hours in advance</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <div>
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className="border-coffee-300 text-coffee-700 hover:bg-coffee-50"
                  >
                    Previous
                  </Button>
                )}
              </div>
              
              <div>
                {currentStep < 3 ? (
                  <Button
                    type="button"
                    variant="coffee"
                    onClick={nextStep}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="coffee"
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    Confirm Reservation
                  </Button>
                )}
              </div>
            </div>
          </form>
        ) : (
          /* Success Message */
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-coffee-900 mb-4">Reservation Confirmed!</h3>
            <p className="text-coffee-600 mb-6">
              Thank you for choosing Brew & Bean. We've sent a confirmation email to {formData.email} 
              with all the details of your reservation.
            </p>
            <div className="bg-cream-50 rounded-lg p-4 mb-6">
              <div className="text-sm text-coffee-600 mb-2">Reservation Details:</div>
              <div className="font-semibold text-coffee-900">
                {formData.date} at {formData.time} for {formData.guests} {formData.guests === 1 ? 'guest' : 'guests'}
              </div>
            </div>
            <Button
              onClick={handleClose}
              variant="coffee"
              className="bg-orange-600 hover:bg-orange-700"
            >
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BookingModal
