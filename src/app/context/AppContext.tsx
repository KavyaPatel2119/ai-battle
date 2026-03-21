import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiFetch } from '../services/api';

export interface Event {
  id: string;
  title: string;
  description: string;
  category: 'concerts' | 'comedy' | 'workshops' | 'cultural' | 'other';
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  image: string;
  organizer: string;
  availableSeats: number;
  totalSeats: number;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  quantity: number;
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  token?: string;
}

interface AppContextType {
  user: User | null;
  login: (email: string, password: string, role: 'user' | 'admin') => Promise<void>;
  signup: (name: string, email: string, password: string, role: 'user' | 'admin') => Promise<void>;
  logout: () => void;
  events: Event[];
  savedEvents: string[];
  toggleSaveEvent: (eventId: string) => void;
  bookings: Booking[];
  addBooking: (booking: Booking) => Promise<void>;
  addEvent: (event: Event) => Promise<void>;
  updateEvent: (eventId: string, event: Partial<Event>) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
  addReview: (eventId: string, review: Omit<Review, 'id' | 'date'>) => Promise<void>;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [savedEvents, setSavedEvents] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  // Helper to map _id to id and add safe defaults
  const normalizeId = (item: any) => {
    return { 
      ...item, 
      id: item._id || item.id,
      rating: item.rating || 0,
      reviews: item.reviews || [],
      eventTitle: item.event?.title || item.eventTitle || 'Unknown Event',
      eventDate: item.event?.date || item.eventDate || '',
      eventTime: item.event?.time || item.eventTime || '',
      quantity: item.tickets || item.quantity || 0,
      bookingDate: item.createdAt ? item.createdAt.split('T')[0] : item.bookingDate || '',
      totalPrice: item.totalPrice || 0,
      status: item.status || 'confirmed'
    };
  };

  const fetchEvents = async () => {
    try {
      const data = await apiFetch('/events');
      setEvents(data.map(normalizeId));
    } catch (error) {
      console.error('Failed to fetch events', error);
    }
  };

  const fetchBookings = async () => {
    if (!user) return;
    try {
      const data = await apiFetch('/bookings/user');
      setBookings(data.map(normalizeId));
    } catch (error) {
      console.error('Failed to fetch bookings', error);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('citybeat_user');
    const savedEventsData = localStorage.getItem('citybeat_saved');
    const savedDarkMode = localStorage.getItem('citybeat_darkmode');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedEventsData) setSavedEvents(JSON.parse(savedEventsData));
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
    
    fetchEvents();
  }, []);

  useEffect(() => {
    if (user) {
      fetchBookings();
    } else {
      setBookings([]);
    }
  }, [user]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const login = async (email: string, password: string, role: 'user' | 'admin') => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    });
    const loggedInUser: User = { ...normalizeId(data), token: data.token };
    setUser(loggedInUser);
    localStorage.setItem('citybeat_user', JSON.stringify(loggedInUser));
  };

  const signup = async (name: string, email: string, password: string, role: 'user' | 'admin') => {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role }),
    });
    const newUser: User = { ...normalizeId(data), token: data.token };
    setUser(newUser);
    localStorage.setItem('citybeat_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('citybeat_user');
  };

  const toggleSaveEvent = (eventId: string) => {
    setSavedEvents(prev => {
      const newSaved = prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId];
      localStorage.setItem('citybeat_saved', JSON.stringify(newSaved));
      return newSaved;
    });
  };

  const addBooking = async (booking: Booking) => {
    try {
      const data = await apiFetch('/bookings', {
        method: 'POST',
        body: JSON.stringify({ eventId: booking.eventId, tickets: booking.quantity }),
      });
      setBookings(prev => [...prev, normalizeId(data)]);
      await fetchEvents(); // Refresh available seats
    } catch (error) {
      console.error('Failed to add booking', error);
      throw error;
    }
  };

  const addEvent = async (event: Event) => {
    try {
      const data = await apiFetch('/events', {
        method: 'POST',
        body: JSON.stringify(event),
      });
      setEvents(prev => [...prev, normalizeId(data)]);
    } catch (error) {
      console.error('Failed to create event', error);
      throw error;
    }
  };

  const updateEvent = async (eventId: string, updatedEvent: Partial<Event>) => {
    try {
      const data = await apiFetch(`/events/${eventId}`, {
        method: 'PUT',
        body: JSON.stringify(updatedEvent),
      });
      setEvents(prev => prev.map(e => (e.id === eventId ? normalizeId(data) : e)));
    } catch (error) {
      console.error('Failed to update event', error);
      throw error;
    }
  };

  const deleteEvent = async (eventId: string) => {
    try {
      await apiFetch(`/events/${eventId}`, {
        method: 'DELETE',
      });
      setEvents(prev => prev.filter(e => e.id !== eventId));
    } catch (error) {
      console.error('Failed to delete event', error);
      throw error;
    }
  };

  const addReview = async (eventId: string, review: Omit<Review, 'id' | 'date'>) => {
    try {
      await apiFetch('/reviews', {
        method: 'POST',
        body: JSON.stringify({ event: eventId, rating: review.rating, comment: review.comment }),
      });
      await fetchEvents(); // Refresh event to get the new reviews and updated rating
    } catch (error) {
      console.error('Failed to add review', error);
      throw error;
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const newValue = !prev;
      localStorage.setItem('citybeat_darkmode', JSON.stringify(newValue));
      return newValue;
    });
  };

  return (
    <AppContext.Provider value={{
      user,
      login,
      signup,
      logout,
      events,
      savedEvents,
      toggleSaveEvent,
      bookings,
      addBooking,
      addEvent,
      updateEvent,
      deleteEvent,
      addReview,
      darkMode,
      toggleDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
};
