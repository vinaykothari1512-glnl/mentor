import { useLocalStorage } from './useLocalStorage';
import { Mentor, Session, TimeSlot, Booking, Review, User } from '../types';

const defaultMentor: Mentor = {
  id: '1',
  name: 'Vinay Kothari',
  title: 'Senior Data Scientist | GenAI Specialist',
  company: 'TechCorp Inc.',
  location: 'Bangalore, India',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
  rating: 4.8,
  reviewCount: 128,
  experience: '10+ years experience',
  responseTime: 'Avg. response: 2 hours',
  bio: "I'm a Senior Data Scientist with over 10 years of experience in building machine learning systems at scale. Currently leading the GenAI initiatives at TechCorp, where I work on cutting-edge NLP and computer vision applications. Previously, I've built recommendation systems for e-commerce and fraud detection models for fintech.",
  specializations: ['Generative AI applications', 'MLOps and model deployment', 'Career growth in Data Science', 'Interview preparation', 'Technical leadership'],
  industries: ['Technology', 'Finance', 'E-commerce', 'Healthcare'],
  languages: ['English (Fluent)', 'Hindi (Native)'],
  socialLinks: {
    linkedin: '#',
    twitter: '#',
    github: '#'
  }
};

const defaultSessions: Session[] = [
  {
    id: '1',
    title: 'Career Strategy Call',
    description: 'Get personalized advice on advancing your Data Science career, transitioning roles, or breaking into the field.',
    duration: 30,
    price: 1499,
    type: 'video',
    icon: 'fas fa-video'
  },
  {
    id: '2',
    title: 'Portfolio & Resume Review',
    description: 'Detailed feedback on your projects, GitHub profile, and resume to make you stand out to recruiters.',
    duration: 45,
    price: 2499,
    type: 'audio',
    icon: 'fas fa-phone'
  },
  {
    id: '3',
    title: 'GenAI Project Consultation',
    description: 'Technical guidance on implementing Generative AI solutions for your business or personal projects.',
    duration: 60,
    price: 3999,
    type: 'video',
    icon: 'fas fa-video'
  }
];

const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    const dateStr = date.toISOString().split('T')[0];
    const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
    
    times.forEach((time, index) => {
      const [hour, minute] = time.split(':');
      const endHour = String(parseInt(hour) + 1).padStart(2, '0');
      
      slots.push({
        id: `${dateStr}-${time}`,
        date: dateStr,
        startTime: time,
        endTime: `${endHour}:${minute}`,
        available: Math.random() > 0.3, // Random availability
        booked: Math.random() > 0.8 // Some slots are already booked
      });
    });
  }
  
  return slots;
};

const defaultReviews: Review[] = [
  {
    id: '1',
    customerName: 'Priya Sharma',
    customerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    title: 'Excellent Career Guidance',
    content: "Vinay provided invaluable advice on transitioning from a data analyst to a data scientist role. His insights on what skills to focus on and how to position my experience were spot on. I landed a new role within 2 months of our session!",
    date: '2 weeks ago',
    likes: 12,
    sessionType: 'Career Strategy Call'
  },
  {
    id: '2',
    customerName: 'Rahul Patel',
    customerAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    title: 'MLOps Deep Dive',
    content: "As a junior ML engineer, I was struggling with model deployment best practices. Vinay walked me through the entire MLOps pipeline and recommended specific tools for our use case. His practical advice saved us weeks of trial and error.",
    date: '1 month ago',
    likes: 8,
    sessionType: 'GenAI Project Consultation'
  },
  {
    id: '3',
    customerName: 'Ananya Gupta',
    customerAvatar: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    title: 'Great Interview Prep',
    content: "The mock interview with Vinay was extremely helpful. He asked challenging questions and provided detailed feedback on both my technical answers and communication style. I felt much more confident in my actual interviews.",
    date: '2 months ago',
    likes: 5,
    sessionType: 'Portfolio & Resume Review'
  }
];

const defaultUser: User = {
  id: '1',
  name: 'Guest User',
  email: 'guest@example.com',
  role: 'customer'
};

export function useMentorData() {
  const [mentor, setMentor] = useLocalStorage('mentor', defaultMentor);
  const [sessions, setSessions] = useLocalStorage('sessions', defaultSessions);
  const [timeSlots, setTimeSlots] = useLocalStorage('timeSlots', generateTimeSlots());
  const [bookings, setBookings] = useLocalStorage<Booking[]>('bookings', []);
  const [reviews] = useLocalStorage('reviews', defaultReviews);
  const [currentUser, setCurrentUser] = useLocalStorage('currentUser', defaultUser);

  return {
    mentor,
    setMentor,
    sessions,
    setSessions,
    timeSlots,
    setTimeSlots,
    bookings,
    setBookings,
    reviews,
    currentUser,
    setCurrentUser
  };
}