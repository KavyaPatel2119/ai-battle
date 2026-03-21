import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navbar
      'nav.explore': 'Explore Events',
      'nav.create': 'Create Event',
      'nav.dashboard': 'Dashboard',
      'nav.login': 'Login',
      'nav.signup': 'Sign Up',
      'nav.logout': 'Logout',
      
      // Hero
      'hero.title': 'Discover Events Happening Around You 🎉',
      'hero.subtitle': 'Find the best concerts, comedy shows, workshops, and cultural events in your city',
      'hero.search': 'Search events, artists, venues...',
      'hero.explore': 'Explore Events',
      'hero.create': 'Create Event',
      
      // Categories
      'cat.concerts': 'Concerts',
      'cat.comedy': 'Comedy',
      'cat.workshops': 'Workshops',
      'cat.cultural': 'Cultural',
      
      // Common
      'common.bookNow': 'Book Now',
      'common.viewDetails': 'View Details',
      'common.filter': 'Filter',
      'common.search': 'Search',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.submit': 'Submit',
      'common.edit': 'Edit',
      'common.delete': 'Delete',
      
      // Auth
      'auth.login': 'Sign In',
      'auth.signup': 'Sign Up',
      'auth.name': 'Name',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.role': 'Role',
      'auth.user': 'User',
      'auth.admin': 'Admin',
      'auth.remember': 'Remember Me',
      'auth.forgot': 'Forgot Password?',
      'auth.hasAccount': 'Already have an account?',
      'auth.noAccount': "Don't have an account?",
      
      // Dashboard
      'dash.welcome': 'Welcome back',
      'dash.recommended': 'Recommended Events',
      'dash.upcoming': 'Upcoming Bookings',
      'dash.saved': 'Saved Events',
      
      // Event
      'event.organizer': 'Organizer',
      'event.date': 'Date & Time',
      'event.venue': 'Venue',
      'event.price': 'Price',
      'event.seats': 'Available Seats',
      'event.reviews': 'Reviews',
      
      // Booking
      'booking.selectTickets': 'Select Tickets',
      'booking.quantity': 'Quantity',
      'booking.total': 'Total',
      'booking.confirm': 'Confirm Booking',
      
      // Admin
      'admin.createEvent': 'Create New Event',
      'admin.manageEvents': 'Manage Events',
      'admin.bookings': 'Bookings',
      'admin.analytics': 'Analytics',
    }
  },
  hi: {
    translation: {
      'nav.explore': 'इवेंट्स देखें',
      'nav.create': 'इवेंट बनाएं',
      'nav.dashboard': 'डैशबोर्ड',
      'nav.login': 'लॉग इन',
      'nav.signup': 'साइन अप',
      'nav.logout': 'लॉग आउट',
      
      'hero.title': 'अपने आस-पास हो रहे इवेंट्स खोजें 🎉',
      'hero.subtitle': 'अपने शहर में सर्वश्रेष्ठ कॉन्सर्ट, कॉमेडी शो, वर्कशॉप और सांस्कृतिक कार्यक्रम खोजें',
      'hero.search': 'इवेंट्स, कलाकार, स्थान खोजें...',
      'hero.explore': 'इवेंट्स देखें',
      'hero.create': 'इवेंट बनाएं',
      
      'cat.concerts': 'संगीत कार्यक्रम',
      'cat.comedy': 'कॉमेडी',
      'cat.workshops': 'वर्कशॉप',
      'cat.cultural': 'सांस्कृतिक',
      
      'common.bookNow': 'अभी बुक करें',
      'common.viewDetails': 'विवरण देखें',
      'common.filter': 'फ़िल्टर',
      'common.search': 'खोजें',
      'common.save': 'सहेजें',
      'common.cancel': 'रद्द करें',
      'common.submit': 'जमा करें',
      'common.edit': 'संपादित करें',
      'common.delete': 'हटाएं',
      
      'auth.login': 'साइन इन',
      'auth.signup': 'साइन अप',
      'auth.name': 'नाम',
      'auth.email': 'ईमेल',
      'auth.password': 'पासवर्ड',
      'auth.role': 'भूमिका',
      'auth.user': 'यूज़र',
      'auth.admin': 'एडमिन',
      'auth.remember': 'मुझे याद रखें',
      'auth.forgot': 'पासवर्ड भूल गए?',
      'auth.hasAccount': 'पहले से खाता है?',
      'auth.noAccount': 'खाता नहीं है?',
      
      'dash.welcome': 'वापसी पर स्वागत है',
      'dash.recommended': 'अनुशंसित इवेंट्स',
      'dash.upcoming': 'आगामी बुकिंग',
      'dash.saved': 'सहेजे गए इवेंट्स',
      
      'event.organizer': 'आयोजक',
      'event.date': 'तारीख और समय',
      'event.venue': 'स्थान',
      'event.price': 'मूल्य',
      'event.seats': 'उपलब्ध सीटें',
      'event.reviews': 'समीक्षाएं',
      
      'booking.selectTickets': 'टिकट चुनें',
      'booking.quantity': 'संख्या',
      'booking.total': 'कुल',
      'booking.confirm': 'बुकिंग की पुष्टि करें',
      
      'admin.createEvent': 'नया इवेंट बनाएं',
      'admin.manageEvents': 'इवेंट्स प्रबंधित करें',
      'admin.bookings': 'बुकिंग',
      'admin.analytics': 'विश्लेषण',
    }
  },
  gu: {
    translation: {
      'nav.explore': 'ઇવેન્ટ્સ જુઓ',
      'nav.create': 'ઇવેન્ટ બનાવો',
      'nav.dashboard': 'ડેશબોર્ડ',
      'nav.login': 'લૉગિન',
      'nav.signup': 'સાઇન અપ',
      'nav.logout': 'લૉગ આઉટ',
      
      'hero.title': 'તમારી આસપાસ થઈ રહેલા ઇવેન્ટ્સ શોધો 🎉',
      'hero.subtitle': 'તમારા શહેરમાં શ્રેષ્ઠ કોન્સર્ટ, કોમેડી શો, વર્કશોપ અને સાંસ્કૃતિક કાર્યક્રમો શોધો',
      'hero.search': 'ઇવેન્ટ્સ, કલાકારો, સ્થળો શોધો...',
      'hero.explore': 'ઇવેન્ટ્સ જુઓ',
      'hero.create': 'ઇવેન્ટ બનાવો',
      
      'cat.concerts': 'સંગીત કાર્યક્રમો',
      'cat.comedy': 'કોમેડી',
      'cat.workshops': 'વર્કશોપ',
      'cat.cultural': 'સાંસ્કૃતિક',
      
      'common.bookNow': 'હમણાં બુક કરો',
      'common.viewDetails': 'વિગતો જુઓ',
      'common.filter': 'ફિલ્ટર',
      'common.search': 'શોધો',
      'common.save': 'સાચવો',
      'common.cancel': 'રદ કરો',
      'common.submit': 'સબમિટ કરો',
      'common.edit': 'સંપાદિત કરો',
      'common.delete': 'કાઢી નાખો',
      
      'auth.login': 'સાઇન ઇન',
      'auth.signup': 'સાઇન અપ',
      'auth.name': 'નામ',
      'auth.email': 'ઇમેઇલ',
      'auth.password': 'પાસવર્ડ',
      'auth.role': 'ભૂમિકા',
      'auth.user': 'યુઝર',
      'auth.admin': 'એડમિન',
      'auth.remember': 'મને યાદ રાખો',
      'auth.forgot': 'પાસવર્ડ ભૂલી ગયા?',
      'auth.hasAccount': 'પહેલેથી એકાઉન્ટ છે?',
      'auth.noAccount': 'એકાઉન્ટ નથી?',
      
      'dash.welcome': 'પાછા સ્વાગત છે',
      'dash.recommended': 'ભલામણ કરેલ ઇવેન્ટ્સ',
      'dash.upcoming': 'આગામી બુકિંગ',
      'dash.saved': 'સાચવેલ ઇવેન્ટ્સ',
      
      'event.organizer': 'આયોજક',
      'event.date': 'તારીખ અને સમય',
      'event.venue': 'સ્થળ',
      'event.price': 'કિંમત',
      'event.seats': 'ઉપલબ્ધ સીટો',
      'event.reviews': 'સમીક્ષાઓ',
      
      'booking.selectTickets': 'ટિકિટ પસંદ કરો',
      'booking.quantity': 'સંખ્યા',
      'booking.total': 'કુલ',
      'booking.confirm': 'બુકિંગની પુષ્ટિ કરો',
      
      'admin.createEvent': 'નવી ઇવેન્ટ બનાવો',
      'admin.manageEvents': 'ઇવેન્ટ્સ સંચાલિત કરો',
      'admin.bookings': 'બુકિંગ',
      'admin.analytics': 'વિશ્લેષણ',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
