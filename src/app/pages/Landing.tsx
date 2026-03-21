import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { Search, Music, Laugh, Palette, BookOpen, CheckCircle, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { motion } from 'motion/react';

export const Landing: React.FC = () => {
  const { t } = useTranslation();
  const { events } = useApp();
  
  const categories = [
    { key: 'concerts', icon: Music, color: 'from-purple-600 to-purple-800' },
    { key: 'comedy', icon: Laugh, color: 'from-yellow-600 to-orange-600' },
    { key: 'workshops', icon: BookOpen, color: 'from-blue-600 to-blue-800' },
    { key: 'cultural', icon: Palette, color: 'from-pink-600 to-rose-600' },
  ];

  const steps = [
    { title: 'Discover', description: 'Browse events in your city', icon: Search },
    { title: 'Book', description: 'Secure your tickets online', icon: CheckCircle },
    { title: 'Attend', description: 'Enjoy amazing experiences', icon: Star },
    { title: 'Review', description: 'Share your feedback', icon: Star },
  ];

  const testimonials = [
    {
      name: 'Rahul Mehta',
      city: 'Ahmedabad',
      text: 'CityBeat made it so easy to discover and book tickets for the Arijit Singh concert. The whole experience was seamless!',
      rating: 5
    },
    {
      name: 'Priya Patel',
      city: 'Mumbai',
      text: 'I love how I can explore all types of events in one place. Found some amazing workshops through this platform.',
      rating: 5
    },
    {
      name: 'Arjun Sharma',
      city: 'Delhi',
      text: 'The best event discovery platform in India! Great UI and super easy to use.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              {t('hero.subtitle')}
            </p>

            {/* Search Bar */}
            <div className="flex max-w-2xl mx-auto mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder={t('hero.search')}
                  className="pl-12 h-14 text-lg rounded-r-none"
                />
              </div>
              <Link to="/events">
                <Button className="h-14 px-8 rounded-l-none bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  {t('common.search')}
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/events">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  {t('hero.explore')}
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="lg" variant="outline">
                  {t('hero.create')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trending Events */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
              Trending Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.slice(0, 6).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white">
            Explore by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.key} to={`/events?category=${category.key}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`bg-gradient-to-br ${category.color} p-8 rounded-2xl text-white text-center cursor-pointer shadow-lg`}
                  >
                    <Icon className="h-12 w-12 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">{t(`cat.${category.key}`)}</h3>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.city}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Discover Amazing Events?</h2>
            <p className="text-xl mb-8 text-purple-100">Join thousands of event-goers in your city</p>
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
                Get Started Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
