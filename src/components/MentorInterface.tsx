import React, { useState } from 'react';
import { Settings, User, Calendar, DollarSign, BarChart3, Clock, CheckCircle, XCircle } from 'lucide-react';
import { ProfileEditForm } from './ProfileEditForm';
import { SessionsManagement } from './SessionsManagement';
import { AvailabilityManagement } from './AvailabilityManagement';
import { Mentor, Session, TimeSlot, Booking } from '../types';

interface MentorInterfaceProps {
  mentor: Mentor;
  sessions: Session[];
  timeSlots: TimeSlot[];
  bookings: Booking[];
  onMentorUpdate: (mentor: Mentor) => void;
  onSessionsUpdate: (sessions: Session[]) => void;
  onSlotsUpdate: (slots: TimeSlot[]) => void;
}

export function MentorInterface({ 
  mentor, 
  sessions, 
  timeSlots, 
  bookings, 
  onMentorUpdate, 
  onSessionsUpdate, 
  onSlotsUpdate 
}: MentorInterfaceProps) {
  const [activeSection, setActiveSection] = useState('overview');

  const totalEarnings = bookings
    .filter(b => b.status === 'confirmed')
    .reduce((sum, b) => sum + b.sessionPrice, 0);

  const upcomingBookings = bookings.filter(b => 
    b.status === 'confirmed' && new Date(b.slotDate) >= new Date()
  );

  const availableSlots = timeSlots.filter(slot => slot.available && !slot.booked);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const sections = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'sessions', label: 'Sessions', icon: Settings },
    { id: 'availability', label: 'Availability', icon: Calendar },
    { id: 'earnings', label: 'Earnings', icon: DollarSign }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Total Bookings</p>
              <p className="text-3xl font-bold">{bookings.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-purple-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Total Earnings</p>
              <p className="text-3xl font-bold">₹{totalEarnings.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Available Slots</p>
              <p className="text-3xl font-bold">{availableSlots.length}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Avg. Rating</p>
              <p className="text-3xl font-bold">{mentor.rating}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-orange-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming Sessions</h3>
          {upcomingBookings.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-4">No upcoming sessions</p>
          ) : (
            <div className="space-y-3">
              {upcomingBookings.slice(0, 3).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{booking.sessionTitle}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{booking.customerName}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">{formatDate(booking.slotDate)} at {booking.slotTime}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 dark:text-white">₹{booking.sessionPrice.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {bookings.slice(0, 3).map((booking) => (
              <div key={booking.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  booking.status === 'confirmed' ? 'bg-green-500' : 
                  booking.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="flex-grow">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    New booking: {booking.sessionTitle}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Earnings & Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue Breakdown</h3>
          <div className="space-y-3">
            {sessions.map((session) => {
              const sessionBookings = bookings.filter(b => 
                b.sessionId === session.id && b.status === 'confirmed'
              );
              const revenue = sessionBookings.length * session.price;
              
              return (
                <div key={session.id} className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{session.title}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{sessionBookings.length} bookings</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 dark:text-white">₹{revenue.toLocaleString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">All Bookings</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {bookings.slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((booking) => {
              const StatusIcon = booking.status === 'confirmed' ? CheckCircle : 
                               booking.status === 'cancelled' ? XCircle : Clock;
              
              return (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{booking.customerName}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{booking.sessionTitle}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{formatDate(booking.slotDate)}</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <StatusIcon className={`w-4 h-4 ${
                        booking.status === 'confirmed' ? 'text-green-600' :
                        booking.status === 'cancelled' ? 'text-red-600' : 'text-yellow-600'
                      }`} />
                      <span className="text-sm font-medium">{booking.status}</span>
                    </div>
                    <div className="font-bold text-gray-900 dark:text-white">₹{booking.sessionPrice.toLocaleString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6 border dark:border-gray-700">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:w-1/4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 sticky top-6 border dark:border-gray-600">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Mentor Dashboard</h1>
            <nav className="space-y-2">
              {sections.map((section) => {
                const IconComponent = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      activeSection === section.id
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4">
          {activeSection === 'overview' && renderOverview()}
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Profile</h2>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
                <ProfileEditForm mentor={mentor} onUpdate={onMentorUpdate} />
              </div>
            </div>
          )}
          {activeSection === 'sessions' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Sessions</h2>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
                <SessionsManagement sessions={sessions} onUpdate={onSessionsUpdate} />
              </div>
            </div>
          )}
          {activeSection === 'availability' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Availability</h2>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
                <AvailabilityManagement timeSlots={timeSlots} onUpdate={onSlotsUpdate} />
              </div>
            </div>
          )}
          {activeSection === 'earnings' && renderEarnings()}
        </div>
      </div>
    </div>
  );
}