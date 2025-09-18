import React, { useState } from 'react';
import { ProfileHeader } from './ProfileHeader';
import { AboutTab } from './AboutTab';
import { SessionsDisplay } from './SessionsDisplay';
import { BookingFlow } from './BookingFlow';
import { BookingsTab } from './BookingsTab';
import { ReviewsTab } from './ReviewsTab';
import { FAQsTab } from './FAQsTab';
import { Mentor, Session, TimeSlot, Booking, Review, User, BookingFormData } from '../types';

interface VisitorInterfaceProps {
  mentor: Mentor;
  sessions: Session[];
  timeSlots: TimeSlot[];
  bookings: Booking[];
  reviews: Review[];
  currentUser: User;
  onBookingConfirm: (formData: BookingFormData, sessionId: string, slotId: string) => any;
}

const tabs = [
  { id: 'about', label: 'About' },
  { id: 'sessions', label: 'Sessions' },
  { id: 'book', label: 'Book Session' },
  { id: 'bookings', label: 'My Bookings' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faqs', label: 'FAQs' }
];

export function VisitorInterface({ 
  mentor, 
  sessions, 
  timeSlots, 
  bookings, 
  reviews, 
  currentUser, 
  onBookingConfirm 
}: VisitorInterfaceProps) {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedSlotForBooking, setSelectedSlotForBooking] = useState<TimeSlot | null>(null);

  const handleBookClick = () => {
    setActiveTab('book');
    setSelectedSlotForBooking(null);
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlotForBooking(slot);
    setActiveTab('book');
  };

  const handleBookingSuccess = () => {
    setActiveTab('bookings');
    setSelectedSlotForBooking(null);
  };

  const availableSlots = timeSlots.filter(slot => slot.available && !slot.booked);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutTab mentor={mentor} onMentorUpdate={() => {}} />;
      case 'sessions':
        return (
          <SessionsDisplay
            sessions={sessions}
            onBookSession={() => setActiveTab('book')}
          />
        );
      case 'book':
        return (
          <BookingFlow
            sessions={sessions}
            timeSlots={timeSlots}
            onBookingConfirm={onBookingConfirm}
            preSelectedSlot={selectedSlotForBooking}
            onBookingSuccess={handleBookingSuccess}
            onSlotSelect={handleSlotSelect}
          />
        );
      case 'bookings':
        return (
          <BookingsTab
            bookings={bookings}
            onBookingUpdate={() => {}}
            onNavigateToBook={() => setActiveTab('book')}
          />
        );
      case 'reviews':
        return (
          <ReviewsTab
            reviews={reviews}
            rating={mentor.rating}
            reviewCount={mentor.reviewCount}
          />
        );
      case 'faqs':
        return <FAQsTab />;
      default:
        return <AboutTab mentor={mentor} onMentorUpdate={() => {}} />;
    }
  };

  return (
    <>
      <ProfileHeader
        mentor={mentor}
        onMentorUpdate={() => {}}
        onBookClick={handleBookClick}
        isEditable={false}
      />

      <div className="flex flex-col xl:flex-row gap-6">
        <div className="xl:w-2/3">
          {/* Tab Navigation */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm mb-6 overflow-hidden border dark:border-gray-700">
            <div className="flex overflow-x-auto bg-gradient-to-r from-purple-500 to-pink-500">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-6 py-3 font-medium transition-all duration-200 border-b-2 whitespace-nowrap text-sm sm:text-base ${
                    activeTab === tab.id
                      ? 'text-white border-white'
                      : 'text-purple-100 border-transparent hover:text-white hover:border-purple-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {renderTabContent()}
        </div>

        {/* Sidebar */}
        <div className="xl:w-1/3">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6 sticky top-6 border dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Stats</h2>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-purple-700 dark:text-purple-300 font-medium">Total Sessions</span>
                  <span className="text-2xl font-bold text-purple-900 dark:text-purple-200">{sessions.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-700 dark:text-purple-300 font-medium">Available Slots</span>
                  <span className="text-2xl font-bold text-purple-900 dark:text-purple-200">{availableSlots.length}</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-4 border border-green-200 dark:border-green-700">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-green-700 dark:text-green-300 font-medium">Your Bookings</span>
                  <span className="text-2xl font-bold text-green-900 dark:text-green-200">{bookings.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-700 dark:text-green-300 font-medium">Confirmed</span>
                  <span className="text-2xl font-bold text-green-900 dark:text-green-200">
                    {bookings.filter(b => b.status === 'confirmed').length}
                  </span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Session Pricing</h3>
                <div className="space-y-2">
                  {sessions.map((session) => (
                    <div key={session.id} className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">{session.duration} min session</span>
                      <span className="font-medium text-gray-900 dark:text-white">₹{session.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Response Time</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  I typically respond to messages within 2 hours during working hours (9AM-6PM IST). 
                  Outside these hours, expect a response by the next business day.
                </p>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Policies</h3>
                <div className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                  <p>• Free cancellation up to 24 hours before</p>
                  <p>• 50% fee for late cancellations</p>
                  <p>• Rescheduling available up to 12 hours before</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Booking CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-lg p-4 z-30 border-t dark:border-gray-700">
        <button 
          onClick={handleBookClick}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-3 px-4 rounded-lg shadow-lg transition-all duration-200 flex items-center justify-center transform hover:scale-105"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z" />
          </svg>
          Book Session
        </button>
      </div>
    </>
  );
}