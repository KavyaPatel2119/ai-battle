import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useApp, Event } from '../context/AppContext';
import { Calendar, MapPin, IndianRupee, Heart, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { t } = useTranslation();
  const { savedEvents, toggleSaveEvent } = useApp();
  const isSaved = savedEvents.includes(event.id);

  const categoryColors = {
    concerts: 'bg-purple-500',
    comedy: 'bg-yellow-500',
    workshops: 'bg-blue-500',
    cultural: 'bg-pink-500',
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <Badge className={`${categoryColors[event.category]} text-white border-0`}>
            {t(`cat.${event.category}`)}
          </Badge>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleSaveEvent(event.id);
          }}
          className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 rounded-full p-2 hover:bg-white dark:hover:bg-gray-700 transition"
        >
          <Heart 
            className={`h-5 w-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2 line-clamp-2 text-gray-900 dark:text-white">
          {event.title}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{formatDate(event.date)} • {event.time}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="h-4 w-4 mr-2" />
            <span className="line-clamp-1">{event.venue}, {event.city}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-gray-900 dark:text-white">
              <IndianRupee className="h-4 w-4" />
              <span className="font-semibold">{event.price}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
              <span>{event.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        <div className="flex space-x-2">
          <Link to={`/event/${event.id}`} className="flex-1">
            <Button className="w-full" variant="outline">
              {t('common.viewDetails')}
            </Button>
          </Link>
          <Link to={`/booking/${event.id}`} className="flex-1">
            <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              {t('common.bookNow')}
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
