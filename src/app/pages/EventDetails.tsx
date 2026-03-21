import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApp } from '../context/AppContext';
import { Calendar, MapPin, IndianRupee, Users, Star, Heart, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, 'Review must be at least 10 characters'),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

export const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { events, savedEvents, toggleSaveEvent, user, addReview } = useApp();
  const [selectedRating, setSelectedRating] = useState(5);

  const event = events.find(e => e.id === id);
  const isSaved = event ? savedEvents.includes(event.id) : false;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
  });

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Event not found</h2>
          <Link to="/events">
            <Button>Browse Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { 
      weekday: 'long',
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const categoryColors = {
    concerts: 'bg-purple-500',
    comedy: 'bg-yellow-500',
    workshops: 'bg-blue-500',
    cultural: 'bg-pink-500',
  };

  const onSubmitReview = (data: ReviewFormData) => {
    if (!user) {
      toast.error('Please login to leave a review');
      navigate('/login');
      return;
    }

    addReview(event.id, {
      userName: user.name,
      rating: selectedRating,
      comment: data.comment,
    });

    toast.success('Review added successfully!');
    reset();
    setSelectedRating(5);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <Badge className={`${categoryColors[event.category]} text-white border-0 mb-4`}>
              {t(`cat.${event.category}`)}
            </Badge>
            <h1 className="text-5xl font-bold text-white mb-4">{event.title}</h1>
            <div className="flex items-center gap-4 text-white">
              <div className="flex items-center">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="font-semibold">{(event.rating || 0).toFixed(1)}</span>
                <span className="ml-2 text-gray-300">({(event.reviews || []).length} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Event Details</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{formatDate(event.date)}</p>
                    <p className="text-gray-600 dark:text-gray-400">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{event.venue}</p>
                    <p className="text-gray-600 dark:text-gray-400">{event.city}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {event.availableSeats} seats available
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {event.totalSeats - event.availableSeats} already booked
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">About This Event</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{event.description}</p>
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Organized by</h3>
                <p className="text-purple-600">{event.organizer}</p>
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Reviews ({(event.reviews || []).length})
              </h2>

              {/* Add Review Form */}
              {user && (
                <form onSubmit={handleSubmit(onSubmitReview)} className="mb-8 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">Leave a Review</h3>
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(rating => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setSelectedRating(rating)}
                        >
                          <Star
                            className={`h-6 w-6 ${
                              rating <= selectedRating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <Textarea
                    {...register('comment')}
                    placeholder="Share your experience..."
                    className="mb-2"
                  />
                  {errors.comment && (
                    <p className="text-sm text-red-600 mb-2">{errors.comment.message}</p>
                  )}
                  <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600">
                    Submit Review
                  </Button>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {!(event.reviews && event.reviews.length > 0) ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                    No reviews yet. Be the first to review!
                  </p>
                ) : (
                  event.reviews.map(review => (
                    <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900 dark:text-white">{review.userName}</p>
                        <div className="flex">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-1">{review.comment}</p>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg sticky top-24"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Price</p>
                  <div className="flex items-center text-3xl font-bold text-gray-900 dark:text-white">
                    <IndianRupee className="h-8 w-8" />
                    <span>{event.price}</span>
                  </div>
                </div>
              </div>

              <Link to={`/booking/${event.id}`}>
                <Button className="w-full mb-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  {t('common.bookNow')}
                </Button>
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => toggleSaveEvent(event.id)}
                  className="flex items-center gap-2"
                >
                  <Heart className={isSaved ? 'fill-red-500 text-red-500' : ''} />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
                <Button variant="outline" onClick={handleShare} className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
