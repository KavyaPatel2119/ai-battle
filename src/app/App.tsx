import React from 'react';
import { RouterProvider } from 'react-router';
import { AppProvider } from './context/AppContext';
import { Toaster } from './components/ui/sonner';
import { Chatbot } from './components/Chatbot';
import './i18n';
import { router } from './routes';

function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
      <Chatbot />
      <Toaster position="top-right" />
    </AppProvider>
  );
}

export default App;
