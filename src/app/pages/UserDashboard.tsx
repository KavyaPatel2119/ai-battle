import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { Calendar, Heart, Ticket, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { motion } from 'motion/react';

export const UserDashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, events, savedEvents, bookings } = useApp();

  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const recommendedEvents = events.slice(0, 3);
  const savedEventsList = events.filter(e => savedEvents.includes(e.id));
  const upcomingBookings = bookings.filter(b => b.status === 'confirmed');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
            {t('dash.welcome')}, {user.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's what's happening in your world of events
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 mb-1">Total Bookings</p>
                <p className="text-4xl font-bold">{bookings.length}</p>
              </div>
              <Ticket className="h-12 w-12 text-purple-200" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-pink-500 to-rose-700 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-pink-200 mb-1">Saved Events</p>
                <p className="text-4xl font-bold">{savedEvents.length}</p>
              </div>
              <Heart className="h-12 w-12 text-pink-200" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 mb-1">Upcoming</p>
                <p className="text-4xl font-bold">{upcomingBookings.length}</p>
              </div>
              <Calendar className="h-12 w-12 text-blue-200" />
            </div>
          </motion.div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="recommended" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="recommended">
              <TrendingUp className="h-4 w-4 mr-2" />
              Recommended
            </TabsTrigger>
            <TabsTrigger value="bookings">
              <Ticket className="h-4 w-4 mr-2" />
              Bookings
            </TabsTrigger>
            <TabsTrigger value="saved">
              <Heart className="h-4 w-4 mr-2" />
              Saved
            </TabsTrigger>
          </TabsList>

          {/* Recommended Events */}
          <TabsContent value="recommended">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {t('dash.recommended')}
                </h2>
                <Link to="/events">
                  <Button variant="outline">View All</Button>
                </Link>
              </div>
              {recommendedEvents.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center">
                  <TrendingUp className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 dark:text-gray-400">No recommended events at the moment</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendedEvents.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </motion.div>
          </TabsContent>

          {/* Bookings */}
          <TabsContent value="bookings">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                {t('dash.upcoming')}
              </h2>
              {upcomingBookings.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center">
                  <Ticket className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 dark:text-gray-400 mb-4">No bookings yet</p>
                  <Link to="/events">
                    <Button>Explore Events</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingBookings.map(booking => {
                    const event = events.find(e => e.id === booking.eventId);
                    return (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
                      >
                        <div className="flex gap-4">
                          {event && (
                            <img 
                              src={event.image} 
                              alt={booking.eventTitle}
                              className="w-24 h-24 object-cover rounded-xl"
                            />
                          )}
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                              {booking.eventTitle}
                            </h3>
                            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                              <p className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {booking.eventDate} • {booking.eventTime}
                              </p>
                              <p>Venue: {booking.venue}</p>
                              <p>Tickets: {booking.quantity}</p>
                              <p className="font-semibold text-gray-900 dark:text-white">
                                Total: ₹{booking.totalPrice.toFixed(2)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-sm font-medium">
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </TabsContent>

          {/* Saved Events */}
          <TabsContent value="saved">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                {t('dash.saved')}
              </h2>
              {savedEventsList.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center">
                  <Heart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 dark:text-gray-400 mb-4">No saved events</p>
                  <Link to="/events">
                    <Button>Discover Events</Button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedEventsList.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
