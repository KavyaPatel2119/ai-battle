import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { Plus, Calendar, Users, TrendingUp, Edit, Trash2, Eye, Ticket } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const categoryColors: { [key: string]: string } = {
  concerts: 'bg-purple-500',
  comedy: 'bg-yellow-500',
  workshops: 'bg-blue-500',
  cultural: 'bg-pink-500',
};

const formatINR = (value: number) =>
  `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

export const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, events, bookings, deleteEvent } = useApp();

  const isAdmin = !!user && user.role === 'admin';

  React.useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true });
    } else if (user.role !== 'admin') {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  // Hooks hamesha early return se pehle (Rules of Hooks)
  const stats = React.useMemo(() => {
    // cancelled bookings revenue / attendees me count nahi honi chahiye
    const activeBookings = (bookings || []).filter(
      (b) => String(b.status || '').toLowerCase() !== 'cancelled'
    );
    return {
      totalEvents: (events || []).length,
      totalBookings: (bookings || []).length,
      totalRevenue: activeBookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
      totalAttendees: activeBookings.reduce((sum, b) => sum + Number(b.quantity || 0), 0),
    };
  }, [events, bookings]);

  const recentBookings = React.useMemo(() => {
    return [...(bookings || [])]
      .sort(
        (a, b) =>
          new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()
      )
      .slice(0, 5);
  }, [bookings]);

  if (!isAdmin) {
    return null;
  }

  const handleDelete = async (eventId: string, eventTitle: string) => {
    if (!window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) return;
    try {
      await deleteEvent(eventId);
      toast.success('Event deleted successfully');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete event');
    }
  };

  const statCards = [
    {
      label: 'Total Events',
      value: stats.totalEvents,
      icon: Calendar,
      gradient: 'from-purple-500 to-purple-700',
      textColor: 'text-purple-200',
    },
    {
      label: 'Total Bookings',
      value: stats.totalBookings,
      icon: Users,
      gradient: 'from-blue-500 to-blue-700',
      textColor: 'text-blue-200',
    },
    {
      label: 'Total Revenue',
      value: formatINR(stats.totalRevenue),
      icon: TrendingUp,
      gradient: 'from-green-500 to-green-700',
      textColor: 'text-green-200',
    },
    {
      label: 'Total Attendees',
      value: stats.totalAttendees,
      icon: Ticket,
      gradient: 'from-pink-500 to-rose-700',
      textColor: 'text-pink-200',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your events and track performance
            </p>
          </div>
          <Button
            asChild
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Link to="/admin/create">
              <Plus className="h-5 w-5 mr-2" />
              {t('admin.createEvent')}
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`${card.textColor} mb-1`}>{card.label}</p>
                    <p className="text-4xl font-bold">{card.value}</p>
                  </div>
                  <Icon className={`h-12 w-12 ${card.textColor}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Events Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('admin.manageEvents')}
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  {['Event', 'Category', 'Date', 'Price', 'Seats', 'Rating'].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {events.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                    >
                      No events yet. Create your first event!
                    </td>
                  </tr>
                )}
                {events.map((event) => {
                  const totalSeats = Number(event.totalSeats) || 0;
                  const availableSeats = Number(event.availableSeats) || 0;
                  const bookedSeats = Math.max(totalSeats - availableSeats, 0);
                  // totalSeats 0 ho to NaN% na aaye
                  const occupancyRate =
                    totalSeats > 0 ? ((bookedSeats / totalSeats) * 100).toFixed(0) : '0';

                  return (
                    <tr
                      key={event.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {event.title}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {event.city}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          className={`${
                            categoryColors[event.category] || 'bg-gray-500'
                          } text-white border-0`}
                        >
                          {t(`cat.${event.category}`, event.category)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {event.date}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                        {formatINR(event.price)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <p className="text-gray-900 dark:text-white">
                            {availableSeats}/{totalSeats}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400">
                            {occupancyRate}% sold
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-sm text-gray-900 dark:text-white">
                          ⭐ {Number(event.rating || 0).toFixed(1)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" asChild>
                            <Link to={`/event/${event.id}`} aria-label={`View ${event.title}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            {/* NOTE: App routes me /admin/edit/:id route add karna padega */}
                            <Link
                              to={`/admin/edit/${event.id}`}
                              aria-label={`Edit ${event.title}`}
                            >
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Delete ${event.title}`}
                            onClick={() => handleDelete(event.id, event.title)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Recent Bookings
          </h2>
          {recentBookings.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No bookings yet
            </p>
          ) : (
            <div className="space-y-3">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
                >
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {booking.eventTitle}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {booking.quantity} ticket(s) • Booked on {booking.bookingDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      ₹{Number(booking.totalPrice || 0).toFixed(2)}
                    </p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        String(booking.status).toLowerCase() === 'cancelled'
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
