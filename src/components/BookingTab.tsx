import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Mail, MessageSquare, Check, AlertCircle, Video, Phone, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Session, TimeSlot, BookingFormData } from '../types';

interface BookingTabProps {
  sessions: Session[];
  timeSlots: TimeSlot[];
  onBookingConfirm: (formData: BookingFormData, sessionId: string, slotId: string) => any;
  preSelectedSlot?: TimeSlot | null;
  onClearPreSelectedSlot?: () => void;
  onNavigateToBookings?: () => void;
}

export function BookingTab({ 
  sessions, 
  timeSlots, 
  onBookingConfirm, 
  preSelectedSlot,
  onClearPreSelectedSlot,
  onNavigateToBookings
}: BookingTabProps) {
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
    if (onClearPreSelectedSlot) {
      onClearPreSelectedSlot();
    }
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
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 font-medium">Session:</span>
                    <span className="text-gray-900 font-bold">{confirmedBooking.session.title}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 font-medium">Date & Time:</span>
                    <span className="text-gray-900 font-bold">
                      {formatDate(confirmedBooking.slot.date)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 font-medium">Time:</span>
                    <span className="text-gray-900 font-bold">
                      {confirmedBooking.slot.startTime} - {confirmedBooking.slot.endTime} IST
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 font-medium">Duration:</span>
                    <span className="text-gray-900 font-bold">{confirmedBooking.session.duration} minutes</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-2 mt-2">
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
              onClick={() => {
                handleReset();
                if (onNavigateToBookings) {
                  onNavigateToBookings();
                }
              }}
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
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 sm:p-8 mb-6 border dark:border-gray-700">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Book a Session</h2>
        <div className="text-sm text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 px-3 py-1 rounded-full border border-purple-200 dark:border-purple-700">
          Step-by-step booking
        </div>
      </div>
      
      <div className="space-y-8">
        {/* Step 1: Select Session */}
        <div className="relative">
          <div className="flex items-center mb-6">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mr-4 transition-all duration-300 ${
              selectedSession ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
            }`}>
              {selectedSession ? <Check className="w-5 h-5" /> : '1'}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Choose Your Session Type</h3>
            {selectedSession && (
              <div className="ml-auto text-green-600 font-medium text-sm flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-1" />
                Selected
              </div>
            )}
          </div>
          
          <div className="grid gap-4 sm:gap-6">
            {sessions.map((session) => {
              const IconComponent = getSessionIcon(session.type);
              const isSelected = selectedSession?.id === session.id;
              
              return (
                <div
                  key={session.id}
                  onClick={() => setSelectedSession(session)}
                  className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                    isSelected
                      ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 shadow-xl ring-2 ring-purple-200 dark:ring-purple-700'
                      : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 hover:shadow-lg'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="flex-grow">
                      <div className="flex items-center mb-3">
                        <div className={`p-2 rounded-lg mr-3 ${isSelected ? 'bg-purple-500 text-white' : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white text-lg sm:text-xl">{session.title}</h4>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{session.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{session.duration} minutes</span>
                        </div>
                        <div className="flex items-center">
                          <IconComponent className="w-4 h-4 mr-1" />
                          <span className="capitalize">{session.type} call</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">₹{session.price.toLocaleString()}</div>
                      {isSelected && (
                        <div className="text-sm text-purple-600 font-bold flex items-center justify-end">
                          <Check className="w-4 h-4 mr-1" />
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
            <div className="flex items-center mb-6">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mr-4 transition-all duration-300 ${
                selectedSlot ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
              }`}>
                {selectedSlot ? <Check className="w-5 h-5" /> : '2'}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Select Date & Time</h3>
              {selectedSlot && (
                <div className="ml-auto text-green-600 font-medium text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  {formatDate(selectedSlot.date)} at {selectedSlot.startTime}
                </div>
              )}
            </div>
            
            {preSelectedSlot && selectedSlot?.id === preSelectedSlot.id && (
              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                <div className="flex items-center">
                  <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                  <p className="text-blue-800 dark:text-blue-300 font-medium">
                    Pre-selected time slot: <strong>{formatDate(preSelectedSlot.date)} at {preSelectedSlot.startTime} - {preSelectedSlot.endTime}</strong>
                  </p>
                </div>
              </div>
            )}
            
            {Object.keys(groupSlotsByDate()).length > 0 ? (
              <div className="space-y-6">
                {Object.entries(groupSlotsByDate()).map(([date, slots]) => (
                  <div key={date} className="border border-gray-200 dark:border-gray-600 rounded-xl p-6 bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-800">
                    <div className="font-bold mb-4 text-purple-700 dark:text-purple-300 text-lg flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      {formatDate(date)}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {slots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedSlot(slot)}
                          className={`text-center py-4 px-3 border-2 rounded-xl text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                            selectedSlot?.id === slot.id
                              ? 'bg-purple-500 border-purple-500 text-white shadow-lg ring-2 ring-purple-200 dark:ring-purple-700'
                              : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-purple-300 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-sm'
                          }`}
                        >
                          <div className="font-bold text-base">{slot.startTime}</div>
                          <div className="text-xs opacity-75">to {slot.endTime}</div>
                          <div className="text-xs mt-1 opacity-75">IST</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 dark:bg-gray-700 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
                <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-400 dark:text-gray-500" />
                <h4 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No Available Slots</h4>
                <p className="text-gray-500 dark:text-gray-400 mb-2">No time slots are currently available for booking.</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Please check the Availability tab or contact the mentor directly.</p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Your Information */}
        {selectedSession && selectedSlot && (
          <div className="animate-fadeIn">
            <div className="flex items-center mb-6">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mr-4 transition-all duration-300 ${
                formData.customerName.trim() && formData.customerEmail.trim() ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
              }`}>
                {formData.customerName.trim() && formData.customerEmail.trim() ? <Check className="w-5 h-5" /> : '3'}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Your Information</h3>
              {formData.customerName.trim() && formData.customerEmail.trim() && (
                <div className="ml-auto text-green-600 font-medium text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Complete
                </div>
              )}
            </div>
            
            <div className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-xl p-6 border-2 border-gray-200 dark:border-gray-600 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Session Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 h-32 resize-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="What would you like to focus on during this session? Any specific questions or topics?"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Payment Summary & Confirmation */}
        {selectedSession && selectedSlot && formData.customerName.trim() && formData.customerEmail.trim() && (
          <div className="animate-fadeIn">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Review & Confirm</h3>
            </div>
            
            <div className="border-2 rounded-xl p-6 sm:p-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-700 shadow-inner">
              {/* Booking Summary */}
              <div className="mb-8">
                <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-4 flex items-center">
                  <CheckCircle2 className="w-6 h-6 mr-2 text-purple-600 dark:text-purple-400" />
                  Booking Summary
                </h4>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 space-y-4 shadow-sm border dark:border-gray-700">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Session:</span>
                    <span className="font-bold text-gray-900 dark:text-white text-lg">{selectedSession.title}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Date & Time:</span>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {formatDate(selectedSlot.date)} at {selectedSlot.startTime} - {selectedSlot.endTime} IST
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Duration:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{selectedSession.duration} minutes</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Customer:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{formData.customerName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Email:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{formData.customerEmail}</span>
                  </div>
                </div>
              </div>

              {/* Payment Breakdown */}
              <div className="mb-8">
                <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-4 flex items-center">
                  <DollarSign className="w-6 h-6 mr-2 text-green-600 dark:text-green-400" />
                  Payment Details
                </h4>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 space-y-4 shadow-sm border dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Session Fee</span>
                    <span className="font-bold text-lg text-gray-900 dark:text-white">₹{selectedSession.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Platform Fee</span>
                    <span className="font-bold text-lg text-gray-900 dark:text-white">₹{serviceFee}</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-2xl pt-4 border-t-2 border-purple-200">
                    <span className="text-gray-900 dark:text-white">Total Amount</span>
                    <span className="text-purple-600 dark:text-purple-400">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleBooking}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-5 px-6 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed text-xl"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                    Processing Booking...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 mr-2" />
                    Confirm & Pay ₹{total.toLocaleString()}
                  </div>
                )}
              </button>
              
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-4 text-center">
                🔒 Secure payment • By booking, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="mt-12 flex justify-center">
        <div className="flex items-center space-x-4">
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
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-green-500 text-white shadow-lg' 
                    : isActive 
                      ? 'bg-purple-100 text-purple-600 border-2 border-purple-500 shadow-md'
                      : 'bg-gray-200 text-gray-500'
                }`}>
                  {isCompleted ? <Check className="w-5 h-5" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-12 h-1 mx-2 rounded-full transition-all duration-300 ${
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