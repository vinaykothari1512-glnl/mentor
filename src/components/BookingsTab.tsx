import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, MessageSquare, CheckCircle, XCircle, Video, Phone, Filter, Search, RefreshCw } from 'lucide-react';
import { Booking } from '../types';

interface BookingsTabProps {
  bookings: Booking[];
  onBookingUpdate: (bookings: Booking[]) => void;
  onNavigateToBook?: () => void;
}

export function BookingsTab({ bookings, onBookingUpdate, onNavigateToBook }: BookingsTabProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeStr: string) => {
    return timeStr;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-700 bg-green-100 border-green-300';
      case 'pending': return 'text-yellow-700 bg-yellow-100 border-yellow-300';
      case 'cancelled': return 'text-red-700 bg-red-100 border-red-300';
      default: return 'text-gray-700 bg-gray-100 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      const updatedBookings = bookings.map(booking =>
        booking.id === bookingId
          ? { ...booking, status: 'cancelled' as const }
          : booking
      );
      onBookingUpdate(updatedBookings);
    }
  };

  const getSessionIcon = (sessionTitle: string) => {
    if (sessionTitle.toLowerCase().includes('video') || sessionTitle.toLowerCase().includes('consultation')) {
      return Video;
    }
    if (sessionTitle.toLowerCase().includes('audio') || sessionTitle.toLowerCase().includes('call')) {
      return Phone;
    }
    return MessageSquare;
  };

  // Filter and search bookings
  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
    const matchesSearch = searchTerm === '' || 
      booking.sessionTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const sortedBookings = [...filteredBookings].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const upcomingBookings = sortedBookings.filter(b => 
    b.status === 'confirmed' && new Date(b.slotDate) >= new Date()
  );

  const pastBookings = sortedBookings.filter(b => 
    new Date(b.slotDate) < new Date()
  );

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Your Bookings</h2>
            <p className="text-gray-600 dark:text-gray-400">Manage and track all your session bookings</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg">
              {sortedBookings.length} total booking{sortedBookings.length !== 1 ? 's' : ''}
            </div>
            <button
              onClick={() => window.location.reload()}
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              title="Refresh bookings"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-200">{upcomingBookings.length}</div>
            <div className="text-sm text-purple-700 dark:text-purple-300 font-medium">Upcoming</div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-4 border border-green-200 dark:border-green-700">
            <div className="text-2xl font-bold text-green-900 dark:text-green-200">
              {sortedBookings.filter(b => b.status === 'confirmed').length}
            </div>
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">Confirmed</div>
          </div>
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-700">
            <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-200">
              {sortedBookings.filter(b => b.status === 'pending').length}
            </div>
            <div className="text-sm text-yellow-700 dark:text-yellow-300 font-medium">Pending</div>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-200">
              ₹{sortedBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.sessionPrice, 0).toLocaleString()}
            </div>
            <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">Total Spent</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Bookings</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      {sortedBookings.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 sm:p-16 text-center border dark:border-gray-700">
          <Calendar className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No bookings yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">Ready to book your first session? Let's get started!</p>
          <button 
            onClick={onNavigateToBook}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Book Your First Session
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Upcoming Bookings */}
          {upcomingBookings.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-purple-600 dark:text-purple-400" />
                Upcoming Sessions ({upcomingBookings.length})
              </h3>
              <div className="space-y-4">
                {upcomingBookings.map((booking) => {
                  const StatusIcon = getStatusIcon(booking.status);
                  const SessionIcon = getSessionIcon(booking.sessionTitle);
                  
                  return (
                    <div key={booking.id} className="border-2 border-purple-200 dark:border-purple-700 rounded-xl p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.01]">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center">
                              <div className="p-2 bg-purple-500 dark:bg-purple-600 rounded-lg mr-3">
                                <SessionIcon className="w-5 h-5 text-white" />
                              </div>
                              <h4 className="font-bold text-xl text-gray-900 dark:text-white">{booking.sessionTitle}</h4>
                            </div>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 flex items-center gap-2 ${getStatusColor(booking.status)}`}>
                              <StatusIcon className="w-4 h-4" />
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg p-4 border dark:border-gray-600 shadow-sm">
                              <Calendar className="w-5 h-5 mr-3 text-purple-600 dark:text-purple-400" />
                              <div>
                                <div className="font-bold text-gray-900 dark:text-white">{formatDate(booking.slotDate)}</div>
                                <div className="text-gray-600 dark:text-gray-400">{formatTime(booking.slotTime)} IST</div>
                              </div>
                            </div>
                            <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg p-4 border dark:border-gray-600 shadow-sm">
                              <User className="w-5 h-5 mr-3 text-purple-600 dark:text-purple-400" />
                              <div>
                                <div className="font-bold text-gray-900 dark:text-white">{booking.customerName}</div>
                                <div className="text-gray-600 dark:text-gray-400">{booking.customerEmail}</div>
                              </div>
                            </div>
                          </div>
                          
                          {booking.notes && (
                            <div className="mt-4 bg-white dark:bg-gray-700 rounded-lg p-4 border dark:border-gray-600 shadow-sm">
                              <div className="flex items-start">
                                <MessageSquare className="w-5 h-5 mr-3 mt-0.5 text-purple-600 dark:text-purple-400" />
                                <div>
                                  <div className="font-bold text-gray-900 dark:text-white text-sm mb-1">Session Notes:</div>
                                  <div className="text-gray-700 dark:text-gray-300">{booking.notes}</div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-shrink-0 text-center lg:text-right">
                          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-3">
                            ₹{booking.sessionPrice.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                            Booked {new Date(booking.createdAt).toLocaleDateString()}
                          </div>
                          {booking.status === 'confirmed' && (
                            <div className="space-y-3">
                              <button
                                onClick={() => alert('Meeting link: https://meet.google.com/abc-defg-hij\n\nThis link will be active 15 minutes before your session.')}
                                className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 font-bold shadow-md transform hover:scale-105"
                              >
                                Join Session
                              </button>
                              <button
                                onClick={() => handleCancelBooking(booking.id)}
                                className="w-full px-6 py-3 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors font-medium border border-red-200 dark:border-red-700"
                              >
                                Cancel Booking
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Past Bookings */}
          {pastBookings.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Clock className="w-6 h-6 mr-2 text-gray-600 dark:text-gray-400" />
                Past Sessions ({pastBookings.length})
              </h3>
              <div className="space-y-4">
                {pastBookings.map((booking) => {
                  const StatusIcon = getStatusIcon(booking.status);
                  const SessionIcon = getSessionIcon(booking.sessionTitle);
                  
                  return (
                    <div key={booking.id} className="border border-gray-200 dark:border-gray-600 rounded-xl p-6 hover:shadow-md transition-all duration-300 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center">
                              <div className="p-2 bg-gray-500 dark:bg-gray-600 rounded-lg mr-3">
                                <SessionIcon className="w-5 h-5 text-white" />
                              </div>
                              <h4 className="font-bold text-xl text-gray-900 dark:text-white">{booking.sessionTitle}</h4>
                            </div>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 flex items-center gap-2 ${getStatusColor(booking.status)}`}>
                              <StatusIcon className="w-4 h-4" />
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg p-4 border dark:border-gray-600">
                              <Calendar className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                              <div>
                                <div className="font-bold text-gray-900 dark:text-white">{formatDate(booking.slotDate)}</div>
                                <div className="text-gray-600 dark:text-gray-400">{formatTime(booking.slotTime)} IST</div>
                              </div>
                            </div>
                            <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg p-4 border dark:border-gray-600">
                              <User className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                              <div>
                                <div className="font-bold text-gray-900 dark:text-white">{booking.customerName}</div>
                                <div className="text-gray-600 dark:text-gray-400">{booking.customerEmail}</div>
                              </div>
                            </div>
                          </div>
                          
                          {booking.notes && (
                            <div className="mt-4 bg-white dark:bg-gray-700 rounded-lg p-4 border dark:border-gray-600">
                              <div className="flex items-start">
                                <MessageSquare className="w-5 h-5 mr-3 mt-0.5 text-gray-600 dark:text-gray-400" />
                                <div>
                                  <div className="font-bold text-gray-900 dark:text-white text-sm mb-1">Session Notes:</div>
                                  <div className="text-gray-700 dark:text-gray-300">{booking.notes}</div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-shrink-0 text-center lg:text-right">
                          <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-3">
                            ₹{booking.sessionPrice.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Completed {new Date(booking.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Empty State for Filtered Results */}
          {sortedBookings.length === 0 && bookings.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 text-center border dark:border-gray-700">
              <Search className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No bookings found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('all');
                }}
                className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Book New Session CTA */}
      {sortedBookings.length > 0 && (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-2 text-white">Ready for another session?</h3>
          <p className="text-purple-100 dark:text-purple-200 mb-4">Continue your learning journey with more personalized mentoring</p>
          <button
            onClick={onNavigateToBook}
            className="bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 font-bold py-3 px-8 rounded-lg hover:bg-purple-50 dark:hover:bg-gray-700 transition-all duration-200 transform hover:scale-105 shadow-md"
          >
            Book Another Session
          </button>
        </div>
      )}
    </div>
  );
}