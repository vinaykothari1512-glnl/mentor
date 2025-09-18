import React, { useState, useEffect } from 'react';
import { X, Calendar, Video, Phone, MessageCircle, Check, Clock, DollarSign, User, Mail, Sparkles, CheckCircle2 } from 'lucide-react';
import { Session, TimeSlot, BookingFormData } from '../types';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: Session[];
  availableSlots: TimeSlot[];
  selectedSession: Session | null;
  onBookingConfirm: (formData: BookingFormData, sessionId: string, slotId: string) => void;
}

export function BookingDrawer({ 
  isOpen, 
  onClose, 
  sessions,
  availableSlots,
  selectedSession, 
  onBookingConfirm 
}: BookingDrawerProps) {
  const [currentSelectedSession, setCurrentSelectedSession] = useState<Session | null>(selectedSession);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    customerEmail: '',
    notes: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update selected session when prop changes
  useEffect(() => {
    setCurrentSelectedSession(selectedSession);
  }, [selectedSession]);

  const getIcon = (type: Session['type']) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Phone;
      case 'chat': return MessageCircle;
      default: return Video;
    }
  };

  const handleBooking = async () => {
    if (!currentSelectedSession || !selectedSlot || !formData.customerName.trim() || !formData.customerEmail.trim()) {
      alert('Please fill in all required fields and select a time slot');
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

      const bookingDetails = {
        session: currentSelectedSession,
        slot: selectedSlot,
        customer: formData,
        sessionTitle: currentSelectedSession.title,
        sessionPrice: currentSelectedSession.price,
        slotDate: selectedSlot.date,
        slotTime: `${selectedSlot.startTime} - ${selectedSlot.endTime}`,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      onBookingConfirm(formData, currentSelectedSession.id, selectedSlot.id);
      
      setConfirmedBooking(bookingDetails);
      setShowSuccess(true);
    } catch (error) {
      alert('Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setShowSuccess(false);
    setCurrentSelectedSession(null);
    setSelectedSlot(null);
    setFormData({
      customerName: '',
      customerEmail: '',
      notes: ''
    });
    setConfirmedBooking(null);
    onClose();
  };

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

  if (!currentSelectedSession) {
    // Show session selection if no session is selected
    return (
      <>
        {/* Overlay */}
        <div 
          className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={onClose}
        />
        
        {/* Drawer */}
        <div className={`fixed top-0 right-0 w-full max-w-lg h-full bg-white shadow-2xl z-50 overflow-y-auto transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Select a Session</h2>
              <button 
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 transition-colors p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              {sessions.map((session) => {
                const IconComponent = getIcon(session.type);
                return (
                  <div
                    key={session.id}
                    onClick={() => setCurrentSelectedSession(session)}
                    className="border-2 rounded-xl p-5 cursor-pointer hover:border-purple-300 hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-grow">
                        <div className="flex items-center mb-3">
                          <div className="p-2 bg-purple-100 rounded-lg mr-3">
                            <IconComponent className="w-5 h-5 text-purple-600" />
                          </div>
                          <h4 className="font-bold text-gray-900 text-lg">{session.title}</h4>
                        </div>
                        <p className="text-gray-600 text-sm mb-3 leading-relaxed">{session.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="mr-3">{session.duration} minutes</span>
                          <span className="capitalize">{session.type} call</span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl font-bold text-gray-900">₹{session.price.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  }

  const IconComponent = getIcon(currentSelectedSession.type);
  const serviceFee = 150;
  const total = currentSelectedSession.price + serviceFee;

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 w-full max-w-lg h-full bg-white shadow-2xl z-50 overflow-y-auto transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {!showSuccess ? (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Book a Session</h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentSelectedSession(null)}
                  className="text-gray-500 hover:text-gray-700 transition-colors text-sm px-3 py-1 hover:bg-gray-100 rounded-lg"
                >
                  ← Back
                </button>
                <button 
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Selected Session */}
              <div className="border-2 rounded-xl p-5 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-purple-500 rounded-lg mr-3">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">{currentSelectedSession.title}</h3>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{currentSelectedSession.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{currentSelectedSession.duration} minutes • {currentSelectedSession.type} call</span>
                  </div>
                  <div className="font-bold text-xl text-purple-600">₹{currentSelectedSession.price.toLocaleString()}</div>
                </div>
              </div>
              
              {/* Date & Time Selection */}
              <div>
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-purple-600" />
                  Select Date & Time
                </h3>
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {Object.entries(groupSlotsByDate()).map(([date, slots]) => (
                    <div key={date} className="border rounded-xl p-4 bg-gray-50">
                      <div className="font-bold mb-3 text-purple-700 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {formatDate(date)}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {slots.filter(slot => slot.available && !slot.booked).map((slot) => (
                          <button
                            key={slot.id}
                            onClick={() => setSelectedSlot(slot)}
                            className={`text-center py-3 px-3 border-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                              selectedSlot?.id === slot.id
                                ? 'bg-purple-500 border-purple-500 text-white shadow-lg'
                                : 'bg-white border-gray-200 hover:border-purple-300 hover:bg-purple-50'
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
              </div>
              
              {/* User Information */}
              {selectedSlot && (
                <div className="animate-fadeIn">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2 text-purple-600" />
                    Your Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="drawer-name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input 
                        type="text"
                        id="drawer-name"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="drawer-email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input 
                        type="email" 
                        id="drawer-email"
                        value={formData.customerEmail}
                        onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="drawer-notes" className="block text-sm font-medium text-gray-700 mb-2">
                        Session Notes (Optional)
                      </label>
                      <textarea 
                        id="drawer-notes" 
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors resize-none"
                        placeholder="What would you like to focus on?"
                      />
                    </div>
                  </div>
                </div>
              )}
              
              {/* Payment Summary */}
              {currentSelectedSession && selectedSlot && formData.customerName.trim() && formData.customerEmail.trim() && (
                <div className="border-t pt-6 animate-fadeIn">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                    Payment Summary
                  </h3>
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 space-y-3 mb-6 border border-purple-200">
                    <div className="flex justify-between">
                      <span className="text-gray-700 font-medium">Session Fee</span>
                      <span className="font-bold">₹{currentSelectedSession.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700 font-medium">Service Fee</span>
                      <span className="font-bold">₹{serviceFee}</span>
                    </div>
                    <div className="flex justify-between font-bold text-xl pt-3 border-t-2 border-purple-200">
                      <span className="text-gray-900">Total</span>
                      <span className="text-purple-600">₹{total.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleBooking}
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed text-lg"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Confirm & Pay ₹{total.toLocaleString()}
                      </div>
                    )}
                  </button>
                  
                  <p className="text-xs text-gray-600 mt-3 text-center">
                    🔒 Secure payment • By booking, you agree to our terms and conditions
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Success State */
          <div className="p-6 text-center">
            <div className="mb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce shadow-lg">
                  <CheckCircle2 className="text-white w-10 h-10" />
                </div>
                <div className="absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
                  <Sparkles className="text-white w-4 h-4" />
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-3">🎉 Booking Confirmed!</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Your session has been successfully booked and confirmed.
              </p>
              
              {confirmedBooking && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 mb-6 text-left border-2 border-purple-200">
                  <h3 className="font-bold text-lg text-purple-900 mb-4 text-center">📋 Booking Details</h3>
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium">Session:</span>
                        <span className="font-bold text-gray-900">{confirmedBooking.session.title}</span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium">Date:</span>
                        <span className="font-bold text-gray-900">{formatDate(confirmedBooking.slot.date)}</span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium">Time:</span>
                        <span className="font-bold text-gray-900">{confirmedBooking.slot.startTime} - {confirmedBooking.slot.endTime} IST</span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium">Total Paid:</span>
                        <span className="text-green-600 font-bold text-lg">₹{total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-200">
                <div className="flex items-center justify-center mb-2">
                  <Mail className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-blue-800 font-bold">Confirmation Sent!</span>
                </div>
                <p className="text-blue-800 text-sm">
                  Meeting details sent to <strong>{confirmedBooking?.customer?.customerEmail}</strong>
                </p>
              </div>
              
              <button 
                onClick={handleClose}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}