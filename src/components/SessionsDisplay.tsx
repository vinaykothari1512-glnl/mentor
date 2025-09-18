import React from 'react';
import { Video, Phone, MessageCircle, Clock } from 'lucide-react';
import { Session } from '../types';

interface SessionsDisplayProps {
  sessions: Session[];
  onBookSession: () => void;
}

export function SessionsDisplay({ sessions, onBookSession }: SessionsDisplayProps) {
  const getIcon = (type: Session['type']) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Phone;
      case 'chat': return MessageCircle;
      default: return Video;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Available Sessions</h2>
        <div className="text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          {sessions.length} session{sessions.length !== 1 ? 's' : ''} available
        </div>
      </div>
      
      <div className="grid gap-6">
        {sessions.map((session) => {
          const IconComponent = getIcon(session.type);
          
          return (
            <div
              key={session.id}
              className="border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] border-gray-200 hover:border-purple-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-grow">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg mr-4">
                      <IconComponent className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-gray-900">{session.title}</h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="mr-4">{session.duration} minutes</span>
                        <span className="capitalize">{session.type} call</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">{session.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                      <IconComponent className="w-4 h-4 mr-1" />
                      <span className="capitalize font-medium">{session.type} Session</span>
                    </div>
                    <div className="flex items-center text-gray-600 bg-gray-50 px-3 py-1 rounded-full">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="font-medium">{session.duration} minutes</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 text-center lg:text-right">
                  <div className="mb-4">
                    <div className="text-3xl font-bold text-gray-900 mb-1">₹{session.price.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">per session</div>
                  </div>
                  <button
                    onClick={onBookSession}
                    className="w-full lg:w-auto bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {sessions.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <MessageCircle className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No Sessions Available</h3>
          <p className="text-gray-600">The mentor hasn't set up any sessions yet.</p>
        </div>
      )}
    </div>
  );
}