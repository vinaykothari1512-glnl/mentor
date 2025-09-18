import React, { useState } from 'react';
import { Settings, User, Calendar, DollarSign, BarChart3, Plus, Edit2, Trash2, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Mentor, Session, TimeSlot, Booking } from '../types';

interface MentorDashboardProps {
  mentor: Mentor;
  sessions: Session[];
  timeSlots: TimeSlot[];
  bookings: Booking[];
  onMentorUpdate: (mentor: Mentor) => void;
  onSessionsUpdate: (sessions: Session[]) => void;
  onSlotsUpdate: (slots: TimeSlot[]) => void;
}

export function MentorDashboard({ 
  mentor, 
  sessions, 
  timeSlots, 
  bookings, 
  onMentorUpdate, 
  onSessionsUpdate, 
  onSlotsUpdate 
}: MentorDashboardProps) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-600';
      case 'pending': return 'text-yellow-600';
      case 'cancelled': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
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
      <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
      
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
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Sessions</h3>
          {upcomingBookings.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No upcoming sessions</p>
          ) : (
            <div className="space-y-3">
              {upcomingBookings.slice(0, 3).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{booking.sessionTitle}</div>
                    <div className="text-sm text-gray-600">{booking.customerName}</div>
                    <div className="text-xs text-gray-500">{formatDate(booking.slotDate)} at {booking.slotTime}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">₹{booking.sessionPrice.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {bookings.slice(0, 3).map((booking) => (
              <div key={booking.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  booking.status === 'confirmed' ? 'bg-green-500' : 
                  booking.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="flex-grow">
                  <div className="text-sm font-medium text-gray-900">
                    New booking: {booking.sessionTitle}
                  </div>
                  <div className="text-xs text-gray-500">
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


  const renderProfileEdit = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border">
        <ProfileEditForm mentor={mentor} onUpdate={onMentorUpdate} />
      </div>
    </div>
  );

  const renderSessionsManagement = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Manage Sessions</h2>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border">
        <SessionsManagement sessions={sessions} onUpdate={onSessionsUpdate} />
      </div>
    </div>
  );

  const renderAvailabilityManagement = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Manage Availability</h2>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border">
        <AvailabilityManagement timeSlots={timeSlots} onUpdate={onSlotsUpdate} />
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Earnings & Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Breakdown</h3>
          <div className="space-y-3">
            {sessions.map((session) => {
              const sessionBookings = bookings.filter(b => 
                b.sessionId === session.id && b.status === 'confirmed'
              );
              const revenue = sessionBookings.length * session.price;
              
              return (
                <div key={session.id} className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-900">{session.title}</div>
                    <div className="text-sm text-gray-600">{sessionBookings.length} bookings</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">₹{revenue.toLocaleString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">All Bookings</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {bookings.slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((booking) => {
              const StatusIcon = getStatusIcon(booking.status);
              
              return (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{booking.customerName}</div>
                    <div className="text-sm text-gray-600">{booking.sessionTitle}</div>
                    <div className="text-xs text-gray-500">{formatDate(booking.slotDate)}</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <StatusIcon className={`w-4 h-4 ${getStatusColor(booking.status).split(' ')[0]}`} />
                      <span className="text-sm font-medium">{booking.status}</span>
                    </div>
                    <div className="font-bold text-gray-900">₹{booking.sessionPrice.toLocaleString()}</div>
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
    <div className="bg-gradient-to-br from-purple-50 via-white to-pink-50 min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentor Dashboard</h1>
          <p className="text-gray-600">Manage your profile, sessions, and bookings</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-6">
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
                          : 'text-gray-700 hover:bg-gray-100'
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
            {activeSection === 'profile' && renderProfileEdit()}
            {activeSection === 'sessions' && renderSessionsManagement()}
            {activeSection === 'availability' && renderAvailabilityManagement()}
            {activeSection === 'earnings' && renderEarnings()}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileEditForm({ mentor, onUpdate }: { mentor: Mentor; onUpdate: (mentor: Mentor) => void }) {
  const [editForm, setEditForm] = useState(mentor);

  const handleSave = () => {
    onUpdate(editForm);
    alert('Profile updated successfully!');
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setEditForm({ ...editForm, avatar: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-6">
        <div className="relative">
          <img 
            src={editForm.avatar} 
            alt={editForm.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-purple-100"
          />
          <label className="absolute inset-0 rounded-full bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
            <Edit2 className="text-white w-6 h-6" />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>
        <div className="flex-grow space-y-3">
          <input
            type="text"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-semibold text-lg"
            placeholder="Your name"
          />
          <input
            type="text"
            value={editForm.title}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Your title"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input
            type="text"
            value={editForm.company}
            onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            value={editForm.location}
            onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
        <textarea
          value={editForm.bio}
          onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-32"
          placeholder="Tell us about yourself..."
        />
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium py-3 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
      >
        Save Profile Changes
      </button>
    </div>
  );
}

function SessionsManagement({ sessions, onUpdate }: { sessions: Session[]; onUpdate: (sessions: Session[]) => void }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newSession, setNewSession] = useState<Omit<Session, 'id'>>({
    title: '',
    description: '',
    duration: 30,
    price: 1499,
    type: 'video',
    icon: 'fas fa-video'
  });

  const handleAdd = () => {
    if (!newSession.title || !newSession.description) return;
    
    const session: Session = {
      ...newSession,
      id: Date.now().toString()
    };
    
    onUpdate([...sessions, session]);
    setNewSession({
      title: '',
      description: '',
      duration: 30,
      price: 1499,
      type: 'video',
      icon: 'fas fa-video'
    });
    setIsAdding(false);
  };

  const handleEdit = (session: Session) => {
    const updatedSessions = sessions.map(s => 
      s.id === session.id ? session : s
    );
    onUpdate(updatedSessions);
    setEditingId(null);
  };

  const handleDelete = (sessionId: string) => {
    if (confirm('Are you sure you want to delete this session?')) {
      onUpdate(sessions.filter(s => s.id !== sessionId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Your Sessions</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          Add Session
        </button>
      </div>

      {isAdding && (
        <div className="border-2 border-dashed border-purple-200 rounded-lg p-5 bg-purple-50">
          <h4 className="font-bold text-lg text-gray-900 mb-4">Add New Session</h4>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Session title"
              value={newSession.title}
              onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <textarea
              placeholder="Session description"
              value={newSession.description}
              onChange={(e) => setNewSession({ ...newSession, description: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
            />
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (min)</label>
                <input
                  type="number"
                  value={newSession.duration}
                  onChange={(e) => setNewSession({ ...newSession, duration: parseInt(e.target.value) || 30 })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                <input
                  type="number"
                  value={newSession.price}
                  onChange={(e) => setNewSession({ ...newSession, price: parseInt(e.target.value) || 1499 })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={newSession.type}
                  onChange={(e) => setNewSession({ ...newSession, type: e.target.value as Session['type'] })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="video">Video Call</option>
                  <option value="audio">Audio Call</option>
                  <option value="chat">Chat</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
              >
                Add Session
              </button>
              <button
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {sessions.map((session) => (
          <div key={session.id} className="border rounded-lg p-5 hover:shadow-md transition-all duration-200 group">
            {editingId === session.id ? (
              <SessionEditForm
                session={session}
                onSave={handleEdit}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-grow">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-lg text-gray-900">{session.title}</h4>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setEditingId(session.id)}
                        className="text-gray-400 hover:text-purple-500 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(session.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 mt-1 mb-3">{session.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="mr-4">{session.duration} minutes</span>
                    <span className="capitalize">{session.type} Call</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">₹{session.price.toLocaleString()}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SessionEditForm({ 
  session, 
  onSave, 
  onCancel 
}: { 
  session: Session; 
  onSave: (session: Session) => void; 
  onCancel: () => void; 
}) {
  const [editForm, setEditForm] = useState(session);

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={editForm.title}
        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-bold text-lg"
      />
      <textarea
        value={editForm.description}
        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
      />
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Duration (min)</label>
          <input
            type="number"
            value={editForm.duration}
            onChange={(e) => setEditForm({ ...editForm, duration: parseInt(e.target.value) || 30 })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
          <input
            type="number"
            value={editForm.price}
            onChange={(e) => setEditForm({ ...editForm, price: parseInt(e.target.value) || 1499 })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={editForm.type}
            onChange={(e) => setEditForm({ ...editForm, type: e.target.value as Session['type'] })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="video">Video Call</option>
            <option value="audio">Audio Call</option>
            <option value="chat">Chat</option>
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onSave(editForm)}
          className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function AvailabilityManagement({ timeSlots, onUpdate }: { timeSlots: TimeSlot[]; onUpdate: (slots: TimeSlot[]) => void }) {
  const [weekOffset, setWeekOffset] = useState(0);

  const getWeekDates = () => {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + (weekOffset * 7));
    
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  const getSlotsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return timeSlots.filter(slot => slot.date === dateStr);
  };

  const toggleSlotAvailability = (slotId: string) => {
    const updatedSlots = timeSlots.map(slot =>
      slot.id === slotId 
        ? { ...slot, available: !slot.available, booked: false }
        : slot
    );
    onUpdate(updatedSlots);
  };

  const addNewSlot = (date: Date, startTime: string, endTime: string) => {
    const dateStr = date.toISOString().split('T')[0];
    const newSlot: TimeSlot = {
      id: `${dateStr}-${startTime}`,
      date: dateStr,
      startTime,
      endTime,
      available: true,
      booked: false
    };

    onUpdate([...timeSlots, newSlot]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Manage Your Availability</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setWeekOffset(weekOffset - 1)}
            className="px-3 py-1 border rounded-md text-sm hover:bg-gray-50 transition-colors"
          >
            ← Previous Week
          </button>
          <span className="px-3 py-1 text-sm font-medium">
            {weekOffset === 0 ? 'This Week' : weekOffset > 0 ? `+${weekOffset} Week${weekOffset > 1 ? 's' : ''}` : `${weekOffset} Week${weekOffset < -1 ? 's' : ''}`}
          </span>
          <button 
            onClick={() => setWeekOffset(weekOffset + 1)}
            className="px-3 py-1 border rounded-md text-sm hover:bg-gray-50 transition-colors"
          >
            Next Week →
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-max">
          <div className="grid grid-cols-7 gap-1 mb-1">
            {weekDates.map((date, index) => (
              <div key={index} className="text-center font-medium text-sm py-2 min-w-[140px]">
                {date.toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {weekDates.map((date, index) => {
              const daySlots = getSlotsForDate(date);
              
              return (
                <div key={index} className="border rounded-md p-2 min-h-[120px] min-w-[140px]">
                  {daySlots.length > 0 ? (
                    <div className="space-y-1">
                      {daySlots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => toggleSlotAvailability(slot.id)}
                          className={`w-full text-left text-xs p-2 rounded transition-all duration-200 ${
                            slot.booked 
                              ? 'bg-red-50 text-red-600 line-through cursor-not-allowed'
                              : slot.available
                                ? 'bg-green-50 text-green-700 hover:bg-green-100 cursor-pointer'
                                : 'bg-gray-50 text-gray-400 hover:bg-gray-100 cursor-pointer'
                          }`}
                        >
                          {slot.startTime} - {slot.endTime}
                          {slot.booked && (
                            <div className="text-[10px] text-red-600 mt-1">Booked</div>
                          )}
                          {slot.available && !slot.booked && (
                            <div className="text-[10px] text-green-600 mt-1">Available</div>
                          )}
                          {!slot.available && !slot.booked && (
                            <div className="text-[10px] text-gray-400 mt-1">Click to enable</div>
                          )}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center text-gray-400 py-4 text-sm">
                      <button
                        onClick={() => {
                          const time = prompt('Enter time slot (e.g., 09:00-10:00):');
                          if (time && time.includes('-')) {
                            const [start, end] = time.split('-');
                            addNewSlot(date, start.trim(), end.trim());
                          }
                        }}
                        className="text-purple-500 hover:text-purple-600 underline"
                      >
                        Add slot
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
        <h4 className="font-semibold text-gray-900 mb-2">Legend</h4>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-100 border border-green-200 rounded mr-2"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-100 border border-red-200 rounded mr-2"></div>
            <span>Booked</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded mr-2"></div>
            <span>Unavailable</span>
          </div>
        </div>
      </div>
    </div>
  );
}