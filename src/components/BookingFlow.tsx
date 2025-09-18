import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Mail, MessageSquare, Check, AlertCircle, Video, Phone, ArrowRight, CheckCircle2, Sparkles, DollarSign } from 'lucide-react';
import { Session, TimeSlot, BookingFormData } from '../types';

interface BookingFlowProps {
  sessions: Session[];
  timeSlots: TimeSlot[];
  onBookingConfirm: (formData: BookingFormData, sessionId: string, slotId: string) => any;
  preSelectedSlot?: TimeSlot | null;
  onBookingSuccess: () => void;
  onSlotSelect: (slot: TimeSlot) => void;
}

export function BookingFlow({ 
  sessions, 
  timeSlots, 
  onBookingConfirm, 
  preSelectedSlot,
  onBookingSuccess,
  onSlotSelect
}: BookingFlowProps) {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(preSelectedSlot || null);
  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    customerEmail: '',
    notes: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update selected slot when preSelectedSlot changes
  useEffect(() => {
    if (preSelectedSlot) {
      setSelectedSlot(preSelectedSlot);
    }
  }, [preSelectedSlot]);

  const availableSlots = timeSlots.filter(slot => slot.available && !slot.booked);

  const groupSlotsByDate = () => {
    const grouped: { [key: string]: TimeSlot[] } = {};
    availableSlots.forEach(slot => {
      if (!grouped[slot.date]) {
        grouped[slot.date] = [];
      }
      grouped[slot.date].push(slot);
    });
    return grouped;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getSessionIcon = (type: Session['type']) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Phone;
      case 'chat': return MessageSquare;
      default: return Video;
    }
  };

  const handleBooking = async () => {
    if (!selectedSession || !selectedSlot || !formData.customerName.trim() || !formData.customerEmail.trim()) {
      alert('Please fill in all required fields and select a session and time slot');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.customerEmail)) {
      alert('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate booking process
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create booking
      const newBooking = onBookingConfirm(formData, selectedSession.id, selectedSlot.id);

      const bookingDetails = {
        id: newBooking?.id || Date.now().toString(),
        session: selectedSession,
        slot: selectedSlot,
        customer: formData,
        sessionTitle: selectedSession.title,
        sessionPrice: selectedSession.price,
        slotDate: selectedSlot.date,
        slotTime: `${selectedSlot.startTime} - ${selectedSlot.endTime}`,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      setConfirmedBooking(bookingDetails);
      setShowSuccess(true);
    } catch (error) {
      alert('Booking failed. Please try again.');
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setShowSuccess(false);
    setSelectedSession(null);
    setSelectedSlot(null);
    setFormData({
      customerName: '',
      customerEmail: '',
      notes: ''
    });
    setConfirmedBooking(null);
  };

  const handleSuccessComplete = () => {
    handleReset();
    onBookingSuccess();
  };

  const serviceFee = 150;
  const total = selectedSession ? selectedSession.price + serviceFee : 0;

  if (showSuccess) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 mb-6">
        <div className="text-center">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce shadow-lg">
              <CheckCircle2 className="text-white w-12 h-12" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="text-white w-4 h-4" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-3">🎉 Booking Confirmed!</h2>
          <p className="text-gray-700 mb-8 text-lg">
            Your session has been successfully booked and confirmed.
          </p>
          
          {confirmedBooking && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 text-left border-2 border-purple-200 shadow-inner">
              <h3 className="font-bold text-xl text-purple-900 mb-6 text-center">📋 Booking Details</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-600 font-medium text-sm">Session:</span>
                      <div className="text-gray-900 font-bold">{confirmedBooking.session.title}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium text-sm">Date:</span>
                      <div className="text-gray-900 font-bold">{formatDate(confirmedBooking.slot.date)}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium text-sm">Time:</span>
                      <div className="text-gray-900 font-bold">{confirmedBooking.slot.startTime} - {confirmedBooking.slot.endTime} IST</div>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium text-sm">Duration:</span>
                      <div className="text-gray-900 font-bold">{confirmedBooking.session.duration} minutes</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center border-t pt-4 mt-4">
                    <span className="text-gray-600 font-medium">Total Paid:</span>
                    <span className="text-green-600 font-bold text-xl">₹{(confirmedBooking.session.price + serviceFee).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="bg-blue-50 rounded-lg p-4 mb-8 border border-blue-200">
            <div className="flex items-center justify-center mb-2">
              <Mail className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-blue-800 font-medium">Confirmation Sent!</span>
            </div>
            <p className="text-blue-800 text-sm text-center">
              A confirmation email with meeting details has been sent to <strong>{confirmedBooking?.customer.customerEmail}</strong>
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleReset}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              Book Another Session
            </button>
            <button 
              onClick={handleSuccessComplete}
              className="flex-1 bg-white border-2 border-purple-500 text-purple-600 hover:bg-purple-50 font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              View My Bookings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Book a Session</h2>
        <div className="text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Step-by-step booking
        </div>
      </div>
      
      <div className="space-y-6">
        {/* Step 1: Select Session */}
        <div className="relative">
          <div className="flex items-center mb-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 transition-all duration-300 ${
              selectedSession ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
            }`}>
              {selectedSession ? <Check className="w-4 h-4" /> : '1'}
            </div>
            <h3 className="text-lg font-bold text-gray-900">Choose Your Session Type</h3>
            {selectedSession && (
              <div className="ml-auto text-green-600 font-medium text-sm flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-1" />
                Selected
              </div>
            )}
          </div>
          
          <div className="grid gap-4">
            {sessions.map((session) => {
              const IconComponent = getSessionIcon(session.type);
              const isSelected = selectedSession?.id === session.id;
              
              return (
                <div
                  key={session.id}
                  onClick={() => setSelectedSession(session)}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                    isSelected
                      ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 shadow-lg ring-2 ring-purple-200'
                      : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="flex-grow">
                      <div className="flex items-center mb-2">
                        <div className={`p-2 rounded-lg mr-3 ${isSelected ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-600'}`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg">{session.title}</h4>
                      </div>
                      <p className="text-gray-600 mb-3 text-sm leading-relaxed">{session.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>{session.duration} minutes</span>
                        </div>
                        <div className="flex items-center">
                          <IconComponent className="w-3 h-3 mr-1" />
                          <span className="capitalize">{session.type} call</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">₹{session.price.toLocaleString()}</div>
                      {isSelected && (
                        <div className="text-xs text-purple-600 font-bold flex items-center justify-end">
                          <Check className="w-3 h-3 mr-1" />
                          Selected
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Time Slot */}
        {selectedSession && (
          <div className="animate-fadeIn">
            <div className="flex items-center mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 transition-all duration-300 ${
                selectedSlot ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
              }`}>
                {selectedSlot ? <Check className="w-4 h-4" /> : '2'}
              </div>
              <h3 className="text-lg font-bold text-gray-900">Select Date & Time</h3>
              {selectedSlot && (
                <div className="ml-auto text-green-600 font-medium text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  {formatDate(selectedSlot.date)} at {selectedSlot.startTime}
                </div>
              )}
            </div>
            
            {preSelectedSlot && selectedSlot?.id === preSelectedSlot.id && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center">
                  <Sparkles className="w-4 h-4 text-blue-600 mr-2" />
                  <p className="text-blue-800 font-medium text-sm">
                    Pre-selected: <strong>{formatDate(preSelectedSlot.date)} at {preSelectedSlot.startTime} - {preSelectedSlot.endTime}</strong>
                  </p>
                </div>
              </div>
            )}
            
            {Object.keys(groupSlotsByDate()).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(groupSlotsByDate()).map(([date, slots]) => (
                  <div key={date} className="border rounded-xl p-4 bg-gradient-to-r from-gray-50 to-white">
                    <div className="font-bold mb-3 text-purple-700 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatDate(date)}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                      {slots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedSlot(slot)}
                          className={`text-center py-3 px-2 border-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                            selectedSlot?.id === slot.id
                              ? 'bg-purple-500 border-purple-500 text-white shadow-lg ring-2 ring-purple-200'
                              : 'bg-white border-gray-200 text-gray-700 hover:border-purple-300 hover:bg-purple-50 shadow-sm'
                          }`}
                        >
                          <div className="font-bold">{slot.startTime}</div>
                          <div className="text-xs opacity-75">to {slot.endTime}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Available Slots</h4>
                <p className="text-gray-500 text-sm">No time slots are currently available for booking.</p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Your Information */}
        {selectedSession && selectedSlot && (
          <div className="animate-fadeIn">
            <div className="flex items-center mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 transition-all duration-300 ${
                formData.customerName.trim() && formData.customerEmail.trim() ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
              }`}>
                {formData.customerName.trim() && formData.customerEmail.trim() ? <Check className="w-4 h-4" /> : '3'}
              </div>
              <h3 className="text-lg font-bold text-gray-900">Your Information</h3>
              {formData.customerName.trim() && formData.customerEmail.trim() && (
                <div className="ml-auto text-green-600 font-medium text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Complete
                </div>
              )}
            </div>
            
            <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border-2 border-gray-200 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Session Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 h-24 resize-none transition-all duration-200"
                  placeholder="What would you like to focus on during this session?"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Payment Summary & Confirmation */}
        {selectedSession && selectedSlot && formData.customerName.trim() && formData.customerEmail.trim() && (
          <div className="animate-fadeIn">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                4
              </div>
              <h3 className="text-lg font-bold text-gray-900">Review & Confirm</h3>
            </div>
            
            <div className="border-2 rounded-xl p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-inner">
              {/* Booking Summary */}
              <div className="mb-6">
                <h4 className="font-bold text-lg text-gray-900 mb-3 flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-purple-600" />
                  Booking Summary
                </h4>
                <div className="bg-white rounded-xl p-4 space-y-3 shadow-sm border">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600 font-medium">Session:</span>
                      <div className="font-bold text-gray-900">{selectedSession.title}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Date & Time:</span>
                      <div className="font-bold text-gray-900">
                        {formatDate(selectedSlot.date)} at {selectedSlot.startTime} - {selectedSlot.endTime}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Duration:</span>
                      <div className="font-bold text-gray-900">{selectedSession.duration} minutes</div>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Customer:</span>
                      <div className="font-bold text-gray-900">{formData.customerName}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Breakdown */}
              <div className="mb-6">
                <h4 className="font-bold text-lg text-gray-900 mb-3 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                  Payment Details
                </h4>
                <div className="bg-white rounded-xl p-4 space-y-3 shadow-sm border">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Session Fee</span>
                    <span className="font-bold">₹{selectedSession.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Platform Fee</span>
                    <span className="font-bold">₹{serviceFee}</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-lg pt-3 border-t-2 border-purple-200">
                    <span className="text-gray-900">Total Amount</span>
                    <span className="text-purple-600">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleBooking}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Processing Booking...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Confirm & Pay ₹{total.toLocaleString()}
                  </div>
                )}
              </button>
              
              <p className="text-xs text-gray-600 mt-3 text-center">
                🔒 Secure payment • By booking, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="mt-8 flex justify-center">
        <div className="flex items-center space-x-2">
          {[1, 2, 3, 4].map((step) => {
            const isCompleted = 
              (step === 1 && selectedSession) ||
              (step === 2 && selectedSession && selectedSlot) ||
              (step === 3 && selectedSession && selectedSlot && formData.customerName && formData.customerEmail) ||
              (step === 4 && selectedSession && selectedSlot && formData.customerName && formData.customerEmail);
            
            const isActive = 
              (step === 1 && !selectedSession) ||
              (step === 2 && selectedSession && !selectedSlot) ||
              (step === 3 && selectedSession && selectedSlot && (!formData.customerName || !formData.customerEmail)) ||
              (step === 4 && selectedSession && selectedSlot && formData.customerName && formData.customerEmail);

            return (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-green-500 text-white shadow-lg' 
                    : isActive 
                      ? 'bg-purple-100 text-purple-600 border-2 border-purple-500 shadow-md'
                      : 'bg-gray-200 text-gray-500'
                }`}>
                  {isCompleted ? <Check className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-8 h-1 mx-1 rounded-full transition-all duration-300 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}