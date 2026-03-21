Here’s a **very detailed, production-level frontend prompt** you can use with AI tools (like ChatGPT, v0, Lovable, etc.) or as a full specification for building your project 👇

---

# 🎬 CityBeat — Frontend Development Prompt

## 🧠 Project Overview

Build a **fully responsive, modern web frontend** for **CityBeat**, a local event discovery platform focused on Indian cities. The platform allows users to discover, explore, and book tickets for events like concerts, comedy shows, open mics, and cultural gatherings, while admins can create and manage events.

The UI should be **clean, modern, mobile-first**, and similar in polish to platforms like **Airbnb / BookMyShow / Spotify events**.

---

## 🎨 Tech Stack Requirements

* Framework: **React.js (with Vite or Next.js)**
* Styling: **Tailwind CSS**
* State Management: Context API or Redux Toolkit
* Routing: React Router / Next Router
* Icons: Lucide / Heroicons
* Animations: Framer Motion
* Forms: React Hook Form + Zod validation
* i18n: react-i18next (for multi-language support)

---

## 🌐 Core Features to Implement

---

# 🏠 1. Landing Page (Public)

### Sections:

* **Hero Section**

  * Catchy headline: “Discover Events Happening Around You 🎉”
  * Location-based suggestion (default: Ahmedabad)
  * Search bar (events, artists, venues)
  * CTA buttons: “Explore Events”, “Create Event”

* **Trending Events**

  * Cards with:

    * Event Image
    * Title
    * Date & Time
    * Location
    * Price
    * “Book Now” button

* **Categories Section**

  * Concerts 🎵
  * Comedy 😂
  * Workshops 🧠
  * Cultural 🎭

* **How It Works**

  * Discover → Book → Attend → Review

* **Testimonials / Reviews**

* **Footer**

  * Links, contact, social media

---

# 🔐 2. Authentication Pages

## Sign Up Page

* Fields:

  * Name
  * Email
  * Password
  * Role Selection:

    * User
    * Admin
* Validation with error messages
* Social login (Google optional)
* CTA: “Already have an account? Sign In”

## Sign In Page

* Email + Password
* Remember Me checkbox
* Forgot Password
* Role-based redirect after login

---

# 👤 3. User Dashboard

### Features:

* Personalized greeting
* Recommended events
* Upcoming bookings
* Saved events (wishlist)

### Event Discovery:

* Filters:

  * City
  * Date
  * Category
  * Price range
* Search functionality

### Event Card:

* Image
* Title
* Organizer
* Rating ⭐
* Book button

---

# 🎟️ 4. Event Details Page

* Event banner image
* Title + description
* Date & time
* Venue (with map integration optional)
* Ticket pricing
* Available seats
* Organizer info
* Reviews section
* “Book Ticket” button

---

# 💳 5. Booking System (Frontend)

* Ticket selection UI
* Quantity selector
* Price summary
* Mock payment UI (Razorpay/Stripe UI simulation)
* Booking confirmation page

---

# 🧑‍💼 6. Admin Dashboard

### Admin Capabilities:

* Create new event
* Edit/Delete events
* View bookings
* Analytics dashboard (basic UI)

### Create Event Form:

* Event title
* Description
* Category
* Date & time
* Venue
* Ticket price
* Upload image
* Seat limit

---

# 🤖 7. Chatbot Integration (Gemini API)

### Features:

* Floating chatbot UI (bottom-right corner)
* Chat assistant helps:

  * Suggest events
  * Answer FAQs
  * Filter recommendations

### Example Prompts:

* “Suggest comedy events in Ahmedabad”
* “What events are happening this weekend?”

### Implementation Notes:

* Use Gemini API (mock API key placeholder)
* Show typing animation
* Chat UI similar to WhatsApp/ChatGPT

---

# 🌍 8. Multi-Language Support

### Languages:

* English 🇬🇧
* Hindi 🇮🇳
* Gujarati 🇮🇳

### Features:

* Language switcher in navbar
* Dynamic translation using i18next
* Store user preference

---

# 📱 9. Responsive Design

* Mobile-first design
* Breakpoints:

  * Mobile
  * Tablet
  * Desktop
* Hamburger menu for mobile
* Smooth transitions and animations

---

# 🎁 10. Additional Features (Enhancements)

### 🔔 Notifications

* Toast alerts for booking confirmation
* Event reminders UI

### ❤️ Wishlist

* Save favorite events

### ⭐ Reviews & Ratings

* Users can rate events
* Display average rating

### 📍 Location Detection

* Auto-detect city (mock or API)

### 🌙 Dark Mode

* Toggle switch

---

# 🧩 Component Structure

```
/components
  Navbar
  Footer
  EventCard
  EventList
  SearchBar
  Filters
  Chatbot
  LanguageSwitcher
  Modal
/pages
  Landing
  Login
  Signup
  Dashboard
  EventDetails
  AdminDashboard
  CreateEvent
```

---

# 🎨 UI/UX Guidelines

* Use **glassmorphism / soft shadows**
* Rounded cards (xl radius)
* Smooth hover effects
* Skeleton loaders for loading states
* Consistent spacing & typography

---

# 🔐 Role-Based Access

| Feature       | User | Admin |
| ------------- | ---- | ----- |
| View events   | ✅    | ✅     |
| Book tickets  | ✅    | ❌     |
| Create events | ❌    | ✅     |
| Manage events | ❌    | ✅     |

---

# 🚀 Deliverables

* Fully functional frontend
* Clean reusable components
* Responsive across all devices
* Organized folder structure
* Mock API integration ready

---

# 💡 Bonus Ideas (Optional but impressive)

* QR Code ticket UI
* Calendar integration
* Social sharing buttons
* AI-based event recommendations

---

If you want, I can also:

* Generate **actual React code (full project)**
* Design **UI screens (Figma-style)**
* Help you connect **backend (Node.js / Firebase)**

Just tell me 👍
