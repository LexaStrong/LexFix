'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { providers as initialProviders } from '@/data/providers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Ama Mensah',
    phone: '+233 24 123 4567',
    email: 'ama@fixam.com.gh',
    location: 'East Legon, Accra',
    points: 45,
    referralCode: 'AMA-FIX-GH',
  });

  const [role, setRole] = useState('customer'); // 'customer' or 'handyman'
  const [selectedLocation, setSelectedLocation] = useState('East Legon, Accra');
  const [favorites, setFavorites] = useState(['james-mensah', 'kwame-asante']);
  const [providersList, setProvidersList] = useState(initialProviders);

  // Active Booking
  const [currentBooking, setCurrentBooking] = useState(null);

  // Bookings list
  const [bookings, setBookings] = useState([
    {
      id: 'BK001',
      service: 'Tap & Pipe Repair',
      category: 'plumbing',
      date: '24 Nov, 2025',
      time: '10:00 AM',
      status: 'progress',
      provider: 'James Mensah',
      providerId: 'james-mensah',
      price: 80,
      serviceCharge: 10,
      address: 'Boundary Road, East Legon, Accra',
      emoji: '🚰',
      isEmergency: false,
    },
    {
      id: 'BK002',
      service: 'Inverter Backup Wiring',
      category: 'electrical',
      date: '20 Nov, 2025',
      time: '2:00 PM',
      status: 'completed',
      provider: 'Kwame Asante',
      providerId: 'kwame-asante',
      price: 200,
      serviceCharge: 15,
      address: 'Ring Road Central, Osu, Accra',
      emoji: '⚡',
      isEmergency: false,
    },
    {
      id: 'BK003',
      service: 'Emergency Burst Pipe',
      category: 'plumbing',
      date: '15 Nov, 2025',
      time: '11:30 PM',
      status: 'completed',
      provider: 'James Mensah',
      providerId: 'james-mensah',
      price: 150,
      serviceCharge: 20,
      address: 'Airport Hills, Accra',
      emoji: '🚨',
      isEmergency: true,
    },
  ]);

  // Quotes Requested
  const [quotes, setQuotes] = useState([
    {
      id: 'QT101',
      service: 'Water Tank & Booster Pump Setup',
      category: 'plumbing',
      providerName: 'James Mensah',
      providerId: 'james-mensah',
      customerName: 'Ama Mensah',
      description: 'Need a 2500L poly tank on concrete base + automatic 0.5HP booster pump with float switch.',
      photos: ['/images/sample-tank.jpg'],
      status: 'quoted', // 'pending', 'quoted', 'accepted', 'rejected'
      estimatedPrice: 450,
      inspectionFee: 30,
      date: 'Tomorrow, 9:00 AM',
      notes: 'Handyman offered 10% discount on materials sourced directly.'
    }
  ]);

  // Active Chats & Messages
  const [chats, setChats] = useState({
    'james-mensah': [
      { id: '1', sender: 'provider', text: 'Hello Madam Ama, I have received your request for the tap and pipe repair in East Legon.', time: '10:05 AM' },
      { id: '2', sender: 'user', text: 'Thank you James. The water is leaking under the sink and flooding the kitchen tile.', time: '10:06 AM' },
      { id: '3', sender: 'provider', text: 'No problem at all. I am bringing PPR fittings and a heavy-duty sealant. Arriving in 15 minutes.', time: '10:08 AM', isVoice: false },
      {
        id: '4',
        sender: 'provider',
        type: 'quote_card',
        quoteId: 'QT101',
        title: 'Custom Repair Estimate',
        amount: 80,
        status: 'pending',
        time: '10:09 AM'
      }
    ],
    'kwame-asante': [
      { id: '1', sender: 'provider', text: 'Good day! The 5kVA inverter system is tested and operating on zero load faults.', time: 'Yesterday' },
      { id: '2', sender: 'user', text: 'Great work Kwame, the lights transitioned smoothly when power tripped.', time: 'Yesterday' }
    ]
  });

  // FixAm Care Subscriptions
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 'sub-ac',
      title: 'AC Quarterly Deep Clean',
      tier: 'Pro Home',
      frequency: 'Every 3 Months',
      price: 180,
      nextScheduled: '15 Dec, 2025',
      status: 'active',
      icon: '❄️'
    }
  ]);

  // Toggle Favorite
  const toggleFavorite = (providerId) => {
    setFavorites(prev => {
      if (prev.includes(providerId)) {
        return prev.filter(id => id !== providerId);
      } else {
        return [...prev, providerId];
      }
    });
  };

  // Add Booking
  const addBooking = useCallback((newBooking) => {
    const bookingWithId = {
      id: `BK${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'progress',
      ...newBooking
    };
    setBookings(prev => [bookingWithId, ...prev]);
    return bookingWithId;
  }, []);

  // Add Quote
  const addQuote = useCallback((quoteData) => {
    const newQuote = {
      id: `QT${Math.floor(100 + Math.random() * 900)}`,
      status: 'pending',
      date: new Date().toLocaleDateString('en-GB'),
      ...quoteData
    };
    setQuotes(prev => [newQuote, ...prev]);
    return newQuote;
  }, []);

  // Send Message in Chat
  const sendMessage = (providerId, message) => {
    const newMsg = {
      id: String(Date.now()),
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...message
    };

    setChats(prev => ({
      ...prev,
      [providerId]: [...(prev[providerId] || []), newMsg]
    }));

    // Auto-respond simulation
    setTimeout(() => {
      const responses = [
        "Received! On my way now.",
        "Understood. I will come along with all required replacement parts.",
        "Perfect, see you shortly in East Legon!",
        "Thanks for confirming. Safety precautions are ready."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setChats(curr => ({
        ...curr,
        [providerId]: [
          ...(curr[providerId] || []),
          {
            id: String(Date.now() + 1),
            sender: 'provider',
            text: randomResponse,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      }));
    }, 1500);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        role,
        setRole,
        selectedLocation,
        setSelectedLocation,
        favorites,
        toggleFavorite,
        providersList,
        setProvidersList,
        currentBooking,
        setCurrentBooking,
        bookings,
        setBookings,
        addBooking,
        quotes,
        addQuote,
        chats,
        sendMessage,
        subscriptions,
        setSubscriptions,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
