import React, { useState, useEffect } from 'react';
import { Settings, User } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { UserAuth } from './components/UserAuth';
import { VisitorInterface } from './components/VisitorInterface';
import { MentorInterface } from './components/MentorInterface';
import { useMentorData } from './hooks/useMentorData';
import { BookingFormData } from './types';

function App() {
  const { theme } = useTheme();
  const {
    mentor,
    setMentor,
    sessions,
    setSessions,
    timeSlots,
    setTimeSlots,
    bookings,
    setBookings,
    reviews,
    currentUser,
    setCurrentUser
  } = useMentorData();

  const [showMentorInterface, setShowMentorInterface] = useState(false);

  // Handle booking confirmation with proper data structure
  const handleBookingConfirm = (bookingData: BookingFormData, sessionId: string, slotId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    const slot = timeSlots.find(s => s.id === slotId);
    
    if (!session || !slot) {
      console.error('Session or slot not found');
      throw new Error('Invalid session or slot');
    }

    const newBooking = {
      id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      sessionId: session.id,
      slotId: slot.id,
      customerName: bookingData.customerName,
      customerEmail: bookingData.customerEmail,
      notes: bookingData.notes || '',
      status: 'confirmed' as const,
      createdAt: new Date().toISOString(),
      sessionTitle: session.title,
      sessionPrice: session.price,
      slotDate: slot.date,
      slotTime: `${slot.startTime} - ${slot.endTime}`
    };

    // Update bookings state
    setBookings(prevBookings => [...prevBookings, newBooking]);

    // Mark the time slot as booked
    setTimeSlots(prevSlots => 
      prevSlots.map(s =>
        s.id === slot.id
          ? { ...s, booked: true, available: false }
          : s
      )
    );

    return newBooking;
  };

  // Show appropriate interface based on user role
  if (currentUser.role === 'mentor') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 transition-colors duration-300">
        <div className="container mx-auto px-4 py-4 max-w-7xl">
          {/* Header with user auth and interface toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <UserAuth currentUser={currentUser} onUserChange={setCurrentUser} />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowMentorInterface(!showMentorInterface)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 border-2 ${
                  showMentorInterface
                    ? 'bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-gray-700'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 border-transparent'
                }`}
              >
                {showMentorInterface ? (
                  <>
                    <User className="w-4 h-4" />
                    View Public Profile
                  </>
                ) : (
                  <>
                    <Settings className="w-4 h-4" />
                    Mentor Dashboard
                  </>
                )}
              </button>
            </div>
          </div>

          {showMentorInterface ? (
            <MentorInterface
              mentor={mentor}
              sessions={sessions}
              timeSlots={timeSlots}
              bookings={bookings}
              onMentorUpdate={setMentor}
              onSessionsUpdate={setSessions}
              onSlotsUpdate={setTimeSlots}
            />
          ) : (
            <VisitorInterface
              mentor={mentor}
              sessions={sessions}
              timeSlots={timeSlots}
              bookings={bookings.filter(b => b.customerEmail === currentUser.email)}
              reviews={reviews}
              currentUser={currentUser}
              onBookingConfirm={handleBookingConfirm}
            />
          )}
        </div>
      </div>
    );
  }

  // Visitor interface for customers
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <UserAuth currentUser={currentUser} onUserChange={setCurrentUser} />
        </div>

        <VisitorInterface
          mentor={mentor}
          sessions={sessions}
          timeSlots={timeSlots}
          bookings={bookings.filter(b => b.customerEmail === currentUser.email)}
          reviews={reviews}
          currentUser={currentUser}
          onBookingConfirm={handleBookingConfirm}
        />
      </div>
    </div>
  );
}

export default App;