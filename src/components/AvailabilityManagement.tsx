import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { TimeSlot } from '../types';

interface AvailabilityManagementProps {
  timeSlots: TimeSlot[];
  onUpdate: (slots: TimeSlot[]) => void;
}

export function AvailabilityManagement({ timeSlots, onUpdate }: AvailabilityManagementProps) {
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
            className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </button>
          <span className="px-3 py-2 text-sm font-medium bg-purple-50 border border-purple-200 rounded-lg text-purple-700">
            {weekOffset === 0 ? 'This Week' : weekOffset > 0 ? `+${weekOffset} Week${weekOffset > 1 ? 's' : ''}` : `${weekOffset} Week${weekOffset < -1 ? 's' : ''}`}
          </span>
          <button 
            onClick={() => setWeekOffset(weekOffset + 1)}
            className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50 transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-max">
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDates.map((date, index) => {
              const isToday = date.toDateString() === new Date().toDateString();
              return (
                <div key={index} className={`text-center font-medium text-sm py-2 min-w-[140px] rounded-lg ${
                  isToday 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                    : 'bg-gray-50 text-gray-700'
                }`}>
                  {date.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
              );
            })}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {weekDates.map((date, index) => {
              const daySlots = getSlotsForDate(date);
              
              return (
                <div key={index} className="border-2 border-gray-200 rounded-xl p-3 min-h-[200px] min-w-[140px] bg-gradient-to-b from-white to-gray-50">
                  {daySlots.length > 0 ? (
                    <div className="space-y-2">
                      {daySlots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => toggleSlotAvailability(slot.id)}
                          className={`w-full text-left text-sm p-2 rounded-lg transition-all duration-200 transform hover:scale-105 ${
                            slot.booked 
                              ? 'bg-red-50 text-red-600 line-through cursor-not-allowed border border-red-200'
                              : slot.available
                                ? 'bg-green-50 text-green-700 hover:bg-green-100 cursor-pointer border border-green-200'
                                : 'bg-gray-50 text-gray-400 hover:bg-gray-100 cursor-pointer border border-gray-200'
                          }`}
                        >
                          <div className="font-bold">{slot.startTime}</div>
                          <div className="text-xs opacity-75">to {slot.endTime}</div>
                          <div className="text-xs mt-1">
                            {slot.booked && 'Booked'}
                            {slot.available && !slot.booked && 'Available'}
                            {!slot.available && !slot.booked && 'Click to enable'}
                          </div>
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
                        + Add slot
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