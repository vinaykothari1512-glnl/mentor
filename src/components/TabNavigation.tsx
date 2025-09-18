import React from 'react';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'about', label: 'About' },
  { id: 'sessions', label: 'Sessions' },
  { id: 'book', label: 'Book Session' },
  { id: 'availability', label: 'Availability' },
  { id: 'bookings', label: 'My Bookings' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faqs', label: 'FAQs' }
];

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
      <div className="flex overflow-x-auto bg-gradient-to-r from-purple-500 to-pink-500">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-6 py-3 font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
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
  );
}