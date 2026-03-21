import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApp, Event } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const eventSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  category: z.enum(['concerts', 'comedy', 'workshops', 'cultural']),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  venue: z.string().min(3, 'Venue is required'),
  city: z.string().min(2, 'City is required'),
  price: z.number().min(0, 'Price must be positive'),
  image: z.string().url('Must be a valid URL'),
  organizer: z.string().min(2, 'Organizer name is required'),
  totalSeats: z.number().min(1, 'Must have at least 1 seat'),
});

type EventFormData = z.infer<typeof eventSchema>;

export const CreateEvent: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, addEvent } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      category: 'concerts',
      price: 0,
      totalSeats: 100,
    }
  });

  React.useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') {
    return null;
  }

  const onSubmit = async (data: EventFormData) => {
    setIsLoading(true);

    const newEvent: Event = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      availableSeats: data.totalSeats,
      rating: 0,
      reviews: [],
    };

    setTimeout(() => {
      addEvent(newEvent);
      toast.success('Event created successfully!');
      setIsLoading(false);
      navigate('/admin');
    }, 1000);
  };

  const defaultImages: { [key: string]: string } = {
    concerts: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
    comedy: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800',
    workshops: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800',
    cultural: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
            {t('admin.createEvent')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Fill in the details to create a new event
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title */}
              <div className="md:col-span-2">
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  {...register('title')}
                  placeholder="e.g., Arijit Singh Live in Concert"
                  className="mt-1"
                />
                {errors.title && (
                  <p className="text-sm text-red-600 mt-1">{errors.title.message}</p>
                )}
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  placeholder="Describe your event in detail..."
                  rows={4}
                  className="mt-1"
                />
                {errors.description && (
                  <p className="text-sm text-red-600 mt-1">{errors.description.message}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={watch('category')}
                  onValueChange={(value) => {
                    setValue('category', value as any);
                    // Auto-fill image based on category
                    if (!watch('image') || Object.values(defaultImages).includes(watch('image'))) {
                      setValue('image', defaultImages[value]);
                    }
                  }}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="concerts">{t('cat.concerts')}</SelectItem>
                    <SelectItem value="comedy">{t('cat.comedy')}</SelectItem>
                    <SelectItem value="workshops">{t('cat.workshops')}</SelectItem>
                    <SelectItem value="cultural">{t('cat.cultural')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Organizer */}
              <div>
                <Label htmlFor="organizer">Organizer *</Label>
                <Input
                  id="organizer"
                  {...register('organizer')}
                  placeholder="e.g., Live Nation India"
                  className="mt-1"
                />
                {errors.organizer && (
                  <p className="text-sm text-red-600 mt-1">{errors.organizer.message}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  {...register('date')}
                  className="mt-1"
                  min={new Date().toISOString().split('T')[0]}
                />
                {errors.date && (
                  <p className="text-sm text-red-600 mt-1">{errors.date.message}</p>
                )}
              </div>

              {/* Time */}
              <div>
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  type="time"
                  {...register('time')}
                  className="mt-1"
                />
                {errors.time && (
                  <p className="text-sm text-red-600 mt-1">{errors.time.message}</p>
                )}
              </div>

              {/* Venue */}
              <div>
                <Label htmlFor="venue">Venue *</Label>
                <Input
                  id="venue"
                  {...register('venue')}
                  placeholder="e.g., Ahmedabad Arena"
                  className="mt-1"
                />
                {errors.venue && (
                  <p className="text-sm text-red-600 mt-1">{errors.venue.message}</p>
                )}
              </div>

              {/* City */}
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  {...register('city')}
                  placeholder="e.g., Ahmedabad"
                  className="mt-1"
                />
                {errors.city && (
                  <p className="text-sm text-red-600 mt-1">{errors.city.message}</p>
                )}
              </div>

              {/* Price */}
              <div>
                <Label htmlFor="price">Ticket Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  {...register('price', { valueAsNumber: true })}
                  placeholder="500"
                  className="mt-1"
                  min="0"
                  step="50"
                />
                {errors.price && (
                  <p className="text-sm text-red-600 mt-1">{errors.price.message}</p>
                )}
              </div>

              {/* Total Seats */}
              <div>
                <Label htmlFor="totalSeats">Total Seats *</Label>
                <Input
                  id="totalSeats"
                  type="number"
                  {...register('totalSeats', { valueAsNumber: true })}
                  placeholder="100"
                  className="mt-1"
                  min="1"
                />
                {errors.totalSeats && (
                  <p className="text-sm text-red-600 mt-1">{errors.totalSeats.message}</p>
                )}
              </div>

              {/* Image URL */}
              <div className="md:col-span-2">
                <Label htmlFor="image">Event Image URL *</Label>
                <Input
                  id="image"
                  {...register('image')}
                  placeholder="https://example.com/image.jpg"
                  className="mt-1"
                />
                {errors.image && (
                  <p className="text-sm text-red-600 mt-1">{errors.image.message}</p>
                )}
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Or use Unsplash: Search for images related to your event type
                </p>
              </div>

              {/* Preview */}
              {watch('image') && (
                <div className="md:col-span-2">
                  <Label>Image Preview</Label>
                  <img
                    src={watch('image')}
                    alt="Preview"
                    className="mt-2 w-full h-64 object-cover rounded-xl"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800';
                    }}
                  />
                </div>
              )}
            </div>

            {/* Submit Buttons */}
            <div className="mt-8 flex gap-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {isLoading ? 'Creating...' : 'Create Event'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin')}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
