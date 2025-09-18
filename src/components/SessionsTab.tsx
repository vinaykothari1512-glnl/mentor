import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Video, Phone, MessageCircle } from 'lucide-react';
import { Session } from '../types';

interface SessionsTabProps {
  sessions: Session[];
  onSessionsUpdate: (sessions: Session[]) => void;
  onBookSession: (session: Session) => void;
}

export function SessionsTab({ sessions, onSessionsUpdate, onBookSession }: SessionsTabProps) {
  const [isAddingSession, setIsAddingSession] = useState(false);
  const [editingSession, setEditingSession] = useState<string | null>(null);
  const [newSession, setNewSession] = useState<Omit<Session, 'id'>>({
    title: '',
    description: '',
    duration: 30,
    price: 1499,
    type: 'video',
    icon: 'fas fa-video'
  });

  const getIcon = (type: Session['type']) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Phone;
      case 'chat': return MessageCircle;
      default: return Video;
    }
  };

  const handleAddSession = () => {
    if (!newSession.title || !newSession.description) return;
    
    const session: Session = {
      ...newSession,
      id: Date.now().toString()
    };
    
    onSessionsUpdate([...sessions, session]);
    setNewSession({
      title: '',
      description: '',
      duration: 30,
      price: 1499,
      type: 'video',
      icon: 'fas fa-video'
    });
    setIsAddingSession(false);
  };

  const handleEditSession = (session: Session) => {
    const updatedSessions = sessions.map(s => 
      s.id === session.id ? session : s
    );
    onSessionsUpdate(updatedSessions);
    setEditingSession(null);
  };

  const handleDeleteSession = (sessionId: string) => {
    onSessionsUpdate(sessions.filter(s => s.id !== sessionId));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900">Sessions Offered</h2>
        <button
          onClick={() => setIsAddingSession(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          Add Session
        </button>
      </div>
      
      <div className="space-y-4">
        {/* Add New Session Form */}
        {isAddingSession && (
          <div className="border-2 border-dashed border-purple-200 rounded-lg p-5 bg-purple-50">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Add New Session</h3>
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
                  onClick={handleAddSession}
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Add Session
                </button>
                <button
                  onClick={() => setIsAddingSession(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Session Cards */}
        {sessions.map((session) => {
          const IconComponent = getIcon(session.type);
          const isEditing = editingSession === session.id;
          
          return (
            <div key={session.id} className="border rounded-lg p-5 hover:shadow-md transition-all duration-200 group">
              {isEditing ? (
                <EditSessionForm
                  session={session}
                  onSave={handleEditSession}
                  onCancel={() => setEditingSession(null)}
                />
              ) : (
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-grow">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg text-gray-900">{session.title}</h3>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingSession(session.id)}
                          className="text-gray-400 hover:text-purple-500 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSession(session.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 mt-1 mb-3">{session.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <IconComponent className="w-4 h-4 mr-2" />
                      <span className="mr-4 capitalize">{session.type} Call</span>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{session.duration} minutes</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 flex flex-col items-end">
                    <div className="text-2xl font-bold text-gray-900">₹{session.price.toLocaleString()}</div>
                    <button
                      onClick={() => onBookSession(session)}
                      className="mt-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-2 px-4 rounded-lg text-sm transition-all duration-200 transform hover:scale-105 shadow-lg"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EditSessionForm({ 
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