export interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experience: string;
  responseTime: string;
  bio: string;
  specializations: string[];
  industries: string[];
  languages: string[];
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface Session {
  id: string;
  title: string;
  description: string;
  duration: number;
  price: number;
  type: 'video' | 'audio' | 'chat';
  icon: string;
}

export interface TimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
  booked?: boolean;
}

export interface Booking {
  id: string;
  sessionId: string;
  slotId: string;
  customerName: string;
  customerEmail: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
  sessionTitle: string;
  sessionPrice: number;
  slotDate: string;
  slotTime: string;
}

export interface Review {
  id: string;
  customerName: string;
  customerAvatar: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  likes: number;
  sessionType: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'mentor' | 'customer';
}

export interface BookingFormData {
  customerName: string;
  customerEmail: string;
  notes: string;
}