import React, { useState } from 'react';
import { Camera, MapPin, Building, Star, Clock, Briefcase } from 'lucide-react';
import { Mentor } from '../types';

interface ProfileHeaderProps {
  mentor: Mentor;
  onMentorUpdate: (mentor: Mentor) => void;
  onBookClick: () => void;
  isEditable?: boolean;
}

export function ProfileHeader({ mentor, onMentorUpdate, onBookClick, isEditable = false }: ProfileHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(mentor);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        onMentorUpdate({ ...mentor, avatar: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onMentorUpdate(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(mentor);
    setIsEditing(false);
  };

  return (
    <div className="rounded-xl shadow-sm p-6 mb-6 bg-white dark:bg-gray-800 border dark:border-gray-700">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0 relative">
          <div className="relative group">
            <img 
              src={mentor.avatar} 
              alt={mentor.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-purple-100"
            />
            {isEditable && (
              <div className="absolute inset-0 rounded-full bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 flex items-center justify-center">
                <label className="cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Camera className="text-white w-8 h-8" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-grow">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="text-3xl font-bold text-gray-900 border-b-2 border-purple-200 focus:border-purple-500 outline-none bg-transparent"
                  />
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="text-lg text-gray-700 border-b border-gray-200 focus:border-purple-500 outline-none bg-transparent w-full"
                  />
                  <div className="flex gap-4">
                    <div className="flex items-center">
                      <Building className="w-4 h-4 mr-2 text-gray-500" />
                      <input
                        type="text"
                        value={editForm.company}
                        onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                        className="text-gray-700 border-b border-gray-200 focus:border-purple-500 outline-none bg-transparent"
                      />
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                        className="text-gray-700 border-b border-gray-200 focus:border-purple-500 outline-none bg-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{mentor.name}</h1>
                    {isEditable && (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-gray-600 dark:text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300">{mentor.title}</p>
                  <div className="flex items-center mt-2 text-gray-700 dark:text-gray-300">
                    <Building className="w-4 h-4 mr-2" />
                    <span className="mr-4">{mentor.company}</span>
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{mentor.location}</span>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-3 text-center border border-purple-200 dark:border-purple-700">
                <div className="text-purple-700 dark:text-purple-300 font-bold text-2xl">#12</div>
                <div className="text-xs text-purple-600 dark:text-purple-400">in Data Science</div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white rounded-full text-sm flex items-center shadow-sm">
              <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
              <span>{mentor.rating} ({mentor.reviewCount} reviews)</span>
            </span>
            <span className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm border border-purple-200 dark:border-purple-700">
              <Briefcase className="w-4 h-4 mr-1 inline" />
              <span>{mentor.experience}</span>
            </span>
            <span className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm border border-purple-200 dark:border-purple-700">
              <Clock className="w-4 h-4 mr-1 inline" />
              <span>{mentor.responseTime}</span>
            </span>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-white dark:bg-gray-700 border-2 border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">Data Science</span>
            {['GenAI', 'MLOps', 'Python', 'TensorFlow'].map((tag) => (
              <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="md:w-64 flex-shrink-0">
          {isEditable ? (
            <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-700">
              <p className="text-purple-700 dark:text-purple-300 font-medium">Mentor View</p>
              <p className="text-sm text-purple-600 dark:text-purple-400">This is how customers see your profile</p>
            </div>
          ) : (
            <button 
              onClick={onBookClick}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-3 px-4 rounded-lg shadow-lg transition-all duration-200 flex items-center justify-center transform hover:scale-105"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Session
            </button>
          )}
          
          <div className="mt-4 border-t pt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Starting from</span>
              <span className="font-bold text-gray-900 dark:text-white">₹1,499</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Avg. session</span>
              <span className="font-bold text-gray-900 dark:text-white">45 mins</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}