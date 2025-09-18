import React, { useState } from 'react';
import { Edit2, X } from 'lucide-react';
import { Mentor } from '../types';

interface AboutTabProps {
  mentor: Mentor;
  onMentorUpdate: (mentor: Mentor) => void;
}

export function AboutTab({ mentor, onMentorUpdate }: AboutTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: mentor.bio,
    specializations: [...mentor.specializations],
    industries: [...mentor.industries],
    languages: [...mentor.languages]
  });

  const handleSave = () => {
    onMentorUpdate({
      ...mentor,
      bio: editForm.bio,
      specializations: editForm.specializations,
      industries: editForm.industries,
      languages: editForm.languages
    });
    setIsEditing(false);
  };

  const handleAddItem = (type: 'specializations' | 'industries' | 'languages', item: string) => {
    if (item.trim()) {
      setEditForm({
        ...editForm,
        [type]: [...editForm[type], item.trim()]
      });
    }
  };

  const handleRemoveItem = (type: 'specializations' | 'industries' | 'languages', index: number) => {
    setEditForm({
      ...editForm,
      [type]: editForm[type].filter((_, i) => i !== index)
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900">About</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-2 text-purple-500 hover:text-purple-600 transition-colors"
        >
          <Edit2 className="w-4 h-4" />
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>
      
      {isEditing ? (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            <textarea
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
              placeholder="Tell us about yourself..."
            />
          </div>
          
          <EditableList
            title="Specializations"
            items={editForm.specializations}
            onAdd={(item) => handleAddItem('specializations', item)}
            onRemove={(index) => handleRemoveItem('specializations', index)}
          />
          
          <EditableList
            title="Industries"
            items={editForm.industries}
            onAdd={(item) => handleAddItem('industries', item)}
            onRemove={(index) => handleRemoveItem('industries', index)}
          />
          
          <EditableList
            title="Languages"
            items={editForm.languages}
            onAdd={(item) => handleAddItem('languages', item)}
            onRemove={(index) => handleRemoveItem('languages', index)}
          />
          
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium py-2 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
          >
            Save Changes
          </button>
        </div>
      ) : (
        <div>
          <p className="text-gray-700 mb-6">{mentor.bio}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Specializations</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {mentor.specializations.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Industries</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {mentor.industries.map((industry, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm hover:bg-gray-200 transition-colors">
                    {industry}
                  </span>
                ))}
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-3">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {mentor.languages.map((language, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm hover:bg-gray-200 transition-colors">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EditableList({ 
  title, 
  items, 
  onAdd, 
  onRemove 
}: { 
  title: string; 
  items: string[]; 
  onAdd: (item: string) => void; 
  onRemove: (index: number) => void; 
}) {
  const [newItem, setNewItem] = useState('');

  const handleAdd = () => {
    onAdd(newItem);
    setNewItem('');
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{title}</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
            {item}
            <button
              onClick={() => onRemove(index)}
              className="text-purple-500 hover:text-purple-700 ml-1"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder={`Add ${title.toLowerCase()}`}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button
          onClick={handleAdd}
          disabled={!newItem.trim()}
          className="px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 transition-colors"
        >
          Add
        </button>
      </div>
    </div>
  );
}