import { useState, useEffect, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  ChevronRight,
  ShoppingCart,
  Sparkles,
  Award,
  Wallet,
  Compass,
  Check,
  Zap,
  Tag,
  MessageCircle,
  HelpCircle,
  Clock,
  Heart,
  Globe,
  Sun,
  Moon,
  WifiOff,
  UserCheck,
  LogOut,
  Bell,
  UtensilsCrossed,
  Share2,
  AlertCircle
} from 'lucide-react';

import { FoodItem, Restaurant, CartItem, User, LiveOrder, MealPlan } from './types';
import { FOOD_ITEMS, RESTAURANTS, MEAL_PLANS, FESTIVALS, CAMPUS_PICKUP_POINTS } from './data';

// Component imports
import OfflineGame from './components/OfflineGame';
import AiChatbot from './components/AiChatbot';
import LoginModal from './components/LoginModal';
import GroupOrder from './components/GroupOrder';
import LiveTracking from './components/LiveTracking';
import PremiumMembership from './components/PremiumMembership';

// Translation dictionaries
const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    heroTitle: "Your Campus. Your Food. Your Mate.",
    heroSubtitle: "High-speed hot deliveries to hostels, libraries, and class blocks.",
    searchPlaceholder: "Search for food, restaurants, or cuisines...",
    timeBreakfast: "🌅 Breakfast Cravings (6 AM–11 AM)",
    timeLunch: "☀ Afternoon Lunch Fuel (11 AM–4 PM)",
    timeSnacks: "🌇 Evening Tea & Snacks (4 PM–7 PM)",
    timeDinner: "🌙 Campus Dinner (7 PM–11 PM)",
    timeLatenight: "🌃 Midnight Cravings (11 PM–2 AM)",
    categories: "Quick Categories",
    nearbyOffers: "Nearby Hotel Offers",
    claimOffer: "Claim Offer",
    activeCart: "Your Food Cart",
    walletBal: "Pocket Balance",
    loyaltyPoints: "Loyalty Points",
    offlineMode: "Simulate Network Outage (Offline Game)",
    groupOrderBtn: "Split Bill / Group Order",
    preorderPlans: "Semester Meal Plans",
    activeTracking: "Live Order Tracker",
    checkoutBtn: "Confirm Campus Delivery",
    claimedMsg: "Claimed! The discount will be applied during checkout.",
    cod: "Cash on Delivery",
    walletPay: "Pay via MaTE Wallet",
    upi: "Pay via UPI Scanner",
  },
  hi: {
    heroTitle: "आपका कैंपस। आपका खाना। आपका साथी।",
    heroSubtitle: "होस्टलों, पुस्तकालयों और क्लास ब्लॉकों में सुपरफास्ट हॉट डिलीवरी।",
    searchPlaceholder: "भोजन, रेस्तरां या व्यंजन खोजें...",
    timeBreakfast: "🌅 नाश्ता (सुबह 6 - 11 बजे)",
    timeLunch: "☀ दोपहर का भोजन (11 - 4 बजे)",
    timeSnacks: "🌇 शाम की चाय और नाश्ता (शाम 4 - 7 बजे)",
    timeDinner: "🌙 रात्रिभोज (शाम 7 - 11 बजे)",
    timeLatenight: "🌃 देर रात की भूख (रात 11 - सुबह 2 बजे)",
    categories: "त्वरित श्रेणियां",
    nearbyOffers: "आसपास के रेस्तरां ऑफर्स",
    claimOffer: "ऑफर लें",
    activeCart: "आपकी कार्ट",
    walletBal: "पॉकेट बैलेंस",
    loyaltyPoints: "लॉयल्टी पॉइंट्स",
    offlineMode: "होस्टल नेटवर्क समस्या सिम्युलेटर (ऑफलाइन गेम)",
    groupOrderBtn: "ग्रुप आर्डर / बिल स्प्लिट करें",
    preorderPlans: "सेमेस्टर भोजन योजनाएं",
    activeTracking: "लाइव आर्डर ट्रैकर",
    checkoutBtn: "कैंपस डिलीवरी की पुष्टि करें",
    claimedMsg: "सफलतापूर्वक दावा किया! चेकआउट पर छूट मिलेगी।",
    cod: "कैश ऑन डिलीवरी",
    walletPay: "वॉलेट से भुगतान करें",
    upi: "UPI स्कैनर भुगतान",
  },
  ml: {
    heroTitle: "നിങ്ങളുടെ ക്യാമ്പസ്. നിങ്ങളുടെ ഭക്ഷണം. നിങ്ങളുടെ മേറ്റ്.",
    heroSubtitle: "ഹോസ്റ്റലുകളിലും ലൈബ്രറികളിലും അതിവേഗ വിതരണം.",
    searchPlaceholder: "ഭക്ഷണം, റെസ്റ്റോറന്റുകൾ തിരയുക...",
    timeBreakfast: "🌅 പ്രഭാതഭക്ഷണം (6 AM - 11 AM)",
    timeLunch: "☀ ഉച്ചഭക്ഷണം (11 AM - 4 PM)",
    timeSnacks: "🌇 വൈകുന്നേരത്തെ ചായയും പലഹാരങ്ങളും (4 PM - 7 PM)",
    timeDinner: "🌙 അത്താഴം (7 PM - 11 PM)",
    timeLatenight: "🌃 രാത്രിയിലെ വിശപ്പ് (11 PM - 2 AM)",
    categories: "പ്രധാന വിഭാഗങ്ങൾ",
    nearbyOffers: "സമീപത്തെ ഹോട്ടൽ ഓഫറുകൾ",
    claimOffer: "ഓഫർ നേടൂ",
    activeCart: "നിങ്ങളുടെ കാർട്ട്",
    walletBal: "പോക്കറ്റ് ബാലൻസ്",
    loyaltyPoints: "ലോയൽറ്റി പോയിന്റുകൾ",
    offlineMode: "നെറ്റ് വർക്ക് സിമുലേറ്റർ (ഗെയിം കളിക്കുക)",
    groupOrderBtn: "ബിൽ സ്പ്ലിറ്റ് / ഗ്രൂപ്പ് ഓർഡർ",
    preorderPlans: "സെമസ്റ്റർ ഭക്ഷണ പ്ലാനുകൾ",
    activeTracking: "ലൈവ് ട്രാക്കിംഗ്",
    checkoutBtn: "ക്യാമ്പസ് ഓർഡർ ഉറപ്പാക്കുക",
    claimedMsg: "ഓഫർ സ്വന്തമാക്കി! ഡിസ്കൗണ്ട് ചെക്ക്ഔട്ടിൽ ലഭിക്കും.",
    cod: "ക്യാഷ് ഓൺ ഡെലിവറി",
    walletPay: "പേഴ്സ് വഴി പണമടയ്ക്കുക",
    upi: "യുപിഐ സ്കാനർ പെയ്മെന്റ്",
  }
};

export default function App() {
  // -------------------------------------------------------------------------
  // CORE APP STATES
  // -------------------------------------------------------------------------
  const [user, setUser] = useState<User>({
    isLoggedIn: true,
    name: "Surya Krishna",
    email: "suryakrishna1726@gmail.com",
    hostel: "Aryabhata Hostel",
    block: "A-Block",
    floor: "3",
    room: "304",
    campusBuilding: "Sir CV Raman Lab Complex",
    walletBalance: 320,
    isPremium: false,
    loyaltyPoints: 120,
    language: "en"
  });

  const [darkMode, setDarkMode] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'plans' | 'premium'>('home');
  
  // Modals / Panels
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showGroupOrder, setShowGroupOrder] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  // Search, Categories, Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Custom Filter Swiches
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterPriceLimit, setFilterPriceLimit] = useState<number | null>(null); // null, 50, 100, 200
  const [filterDiscountOnly, setFilterDiscountOnly] = useState(false);
  const [filterHealthyOnly, setFilterHealthyOnly] = useState(false);
  const [filterSpicyLevel, setFilterSpicyLevel] = useState<string | null>(null);
  const [filterDistanceLimit, setFilterDistanceLimit] = useState<number | null>(null); // km limit

  // Weather & Time controls
  const [weather, setWeather] = useState<'Clear' | 'Rainy' | 'Hot' | 'Cold'>('Clear');
  const [timeOverride, setTimeOverride] = useState<string | null>(null); // null means automatic, or 'breakfast' etc.
  const [currentFestivalIdx, setCurrentFestivalIdx] = useState(0); // Onam, Ramadan, Diwali, etc.

  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'cod' | 'wallet' | 'upi'>('cod');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0);

  // Active tracking
  const [activeLiveOrder, setActiveLiveOrder] = useState<LiveOrder | null>(null);

  // Wishlist / Favorites
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Push notifications queue
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'info' | 'success' }[]>([]);

  // -------------------------------------------------------------------------
  // AUTO DETECT TIME OF DAY
  // -------------------------------------------------------------------------
  const [systemTimeOfDay, setSystemTimeOfDay] = useState<'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'latenight'>('lunch');

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours >= 6 && hours < 11) {
      setSystemTimeOfDay('breakfast');
    } else if (hours >= 11 && hours < 16) {
      setSystemTimeOfDay('lunch');
    } else if (hours >= 16 && hours < 19) {
      setSystemTimeOfDay('snacks');
    } else if (hours >= 19 && hours < 23) {
      setSystemTimeOfDay('dinner');
    } else {
      setSystemTimeOfDay('latenight');
    }
  }, []);

  const activeTimeOfDay = timeOverride || systemTimeOfDay;

  // Dictionary short-hand
  const t = useMemo(() => {
    return TRANSLATIONS[user.language] || TRANSLATIONS['en'];
  }, [user.language]);

  // -------------------------------------------------------------------------
  // NOTIFICATION UTILITY
  // -------------------------------------------------------------------------
  const triggerNotification = (message: string, type: 'info' | 'success' = 'info') => {
    const id = Math.random().toString();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 5000);
  };

  // -------------------------------------------------------------------------
  // CATEGORIES DEFINITION
  // -------------------------------------------------------------------------
  const CATEGORIES = [
    { name: 'Meals', icon: '🍛' },
    { name: 'Biryani', icon: '🍗' },
    { name: 'Pizza', icon: '🍕' },
    { name: 'Burgers', icon: '🍔' },
    { name: 'Shawarma', icon: '🌯' },
    { name: 'Sandwiches', icon: '🥪' },
    { name: 'Chinese', icon: '🍜' },
    { name: 'South Indian', icon: '🥞' },
    { name: 'Bakery', icon: '🥐' },
    { name: 'Snacks', icon: '🍢' },
    { name: 'Desserts', icon: '🍰' },
    { name: 'Beverages', icon: '☕' },
    { name: 'Healthy Food', icon: '🥗' },
    { name: 'Seafood', icon: '🐟' },
    { name: 'Ice Cream', icon: '🍨' }
  ];

  // -------------------------------------------------------------------------
  // FILTERING LOGIC
  // -------------------------------------------------------------------------
  const filteredFoods = useMemo(() => {
    return FOOD_ITEMS.filter((food) => {
      // 1. Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = food.name.toLowerCase().includes(query);
        const matchesDesc = food.description.toLowerCase().includes(query);
        const matchesCat = food.category.toLowerCase().includes(query);
        const matchesRest = food.restaurantName.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat && !matchesRest) return false;
      }

      // 2. Main Categories
      if (selectedCategory && food.category !== selectedCategory) return false;

      // 3. Time of Day check
      if (food.mealTime && !food.mealTime.includes(activeTimeOfDay as any)) return false;

      // 4. Veg Only
      if (filterVegOnly && !food.isVeg) return false;

      // 5. Price cap limit
      if (filterPriceLimit && food.price > filterPriceLimit) return false;

      // 6. Discount only (either flat or BOGO)
      if (filterDiscountOnly && !food.buy1get1 && !food.comboOffer) return false;

      // 7. Healthy category
      if (filterHealthyOnly && !food.isHealthy) return false;

      // 8. Spicy Level selection
      if (filterSpicyLevel && food.spicyLevel !== filterSpicyLevel) return false;

      // 9. Distance criteria limit
      if (filterDistanceLimit) {
        const rest = RESTAURANTS.find((r) => r.id === food.restaurantId);
        if (rest && rest.distance > filterDistanceLimit) return false;
      }

      return true;
    });
  }, [
    searchQuery,
    selectedCategory,
    activeTimeOfDay,
    filterVegOnly,
    filterPriceLimit,
    filterDiscountOnly,
    filterHealthyOnly,
    filterSpicyLevel,
    filterDistanceLimit
  ]);

  // Weather-specific recommendations calculation
  const weatherRecommendedFoods = useMemo(() => {
    if (weather === 'Rainy') {
      // Maggi, Fried rice, Podi dosa
      return FOOD_ITEMS.filter((f) => ['food-103', 'food-303', 'food-403'].includes(f.id));
    } else if (weather === 'Hot') {
      // Ice Cream, Cold coffee, salad
      return FOOD_ITEMS.filter((f) => ['food-104', 'food-603', 'food-404'].includes(f.id));
    } else if (weather === 'Cold') {
      // Coffee, Lava cake, Biryani
      return FOOD_ITEMS.filter((f) => ['food-104', 'food-601', 'food-201'].includes(f.id));
    }
    // Clear: default trending
    return FOOD_ITEMS.filter((f) => f.isTrending);
  }, [weather]);

  // Festival recommendations
  const activeFestival = FESTIVALS[currentFestivalIdx];
  const festivalRecommendedFoods = useMemo(() => {
    return FOOD_ITEMS.filter((f) => activeFestival.items.includes(f.name));
  }, [activeFestival]);

  // -------------------------------------------------------------------------
  // CART ACTIONS
  // -------------------------------------------------------------------------
  const handleAddToCart = (item: FoodItem, qty = 1, customText = '') => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.item.id === item.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += qty;
        if (customText) updated[idx].customInstructions = customText;
        return updated;
      }
      return [...prev, { item, quantity: qty, customInstructions: customText }];
    });
    triggerNotification(`Added ${item.name} to food bag!`, 'success');
  };

  const updateCartQty = (idx: number, change: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated[idx].quantity += change;
      if (updated[idx].quantity <= 0) {
        return prev.filter((_, i) => i !== idx);
      }
      return updated;
    });
  };

  // Add multiple items from Group splitting
  const handleAddGroupItems = (itemsToAdd: { item: FoodItem; qty: number; guestName: string }[]) => {
    setCart((prev) => {
      const next = [...prev];
      itemsToAdd.forEach(({ item, qty, guestName }) => {
        const idx = next.findIndex((c) => c.item.id === item.id);
        const note = `For ${guestName}`;
        if (idx > -1) {
          next[idx].quantity += qty;
          next[idx].customInstructions = next[idx].customInstructions
            ? `${next[idx].customInstructions}, ${note}`
            : note;
        } else {
          next.push({ item, quantity: qty, customInstructions: note });
        }
      });
      return next;
    });
    triggerNotification(`Group bill split merged into your bag!`, 'success');
  };

  // Calculate cart costs
  const cartSubtotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const deliveryFee = user.isPremium ? 0 : 25;
  const savingsAmount = promoDiscount + (appliedPromo ? 15 : 0);
  const cartTotal = Math.max(0, cartSubtotal + deliveryFee - savingsAmount);

  // -------------------------------------------------------------------------
  // CHECKOUT
  // -------------------------------------------------------------------------
  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (selectedPaymentMethod === 'wallet' && user.walletBalance < cartTotal) {
      alert('Insufficient wallet funds! Add simulated money or select Cash on Delivery.');
      return;
    }

    if (selectedPaymentMethod === 'wallet') {
      setUser((prev) => ({
        ...prev,
        walletBalance: prev.walletBalance - cartTotal,
        loyaltyPoints: prev.loyaltyPoints + Math.floor(cartTotal * 0.1) // 10% loyalty points back
      }));
    } else {
      setUser((prev) => ({
        ...prev,
        loyaltyPoints: prev.loyaltyPoints + Math.floor(cartTotal * 0.05) // 5% points for COD/UPI
      }));
    }

    // Set up a live delivery tracking journey
    const activeRestId = cart[0].item.restaurantId;
    const matchedRest = RESTAURANTS.find((r) => r.id === activeRestId) || RESTAURANTS[0];

    const newOrder: LiveOrder = {
      id: Math.floor(Math.random() * 90000 + 10000).toString(),
      items: cart,
      total: cartSubtotal,
      deliveryFee,
      discount: savingsAmount,
      finalTotal: cartTotal,
      restaurant: matchedRest,
      steps: [
        { label: 'Order Placed', description: 'Your campus kitchen is accepting your ticket.', status: 'completed' },
        { label: 'Restaurant Preparing', description: 'Fresh local ingredients being cooked.', status: 'current' },
        { label: 'Ready for Pickup', description: 'Freshly packed in bio-friendly student wraps.', status: 'upcoming' },
        { label: 'Scooter Out for Delivery', description: 'Speeding through university block lanes.', status: 'upcoming' },
        { label: 'Arrived outside Hostel Block', description: 'Rider is waiting at the optimized lobby canopy.', status: 'upcoming' },
        { label: 'Delivered', description: 'Craving satisfied! Leave a rating.', status: 'upcoming' },
      ],
      currentStepIndex: 1,
      deliveryPartner: {
        name: "Rahul (University Senior)",
        phone: "+91 9876543210",
        rating: 4.9,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
        vehicle: "Red Scooter (MH-12-DE-1726)"
      },
      otp: "3049",
      address: {
        hostel: user.hostel,
        block: user.block,
        floor: user.floor,
        room: user.room,
        campusBuilding: user.campusBuilding
      }
    };

    setActiveLiveOrder(newOrder);
    setCart([]);
    setAppliedPromo(null);
    setPromoDiscount(0);
    triggerNotification(`Order successfully placed! Track it now!`, 'success');
  };

  // Add pocket money
  const handleAddFunds = () => {
    setUser((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + 100
    }));
    triggerNotification('Added ₹100 college pocket money allowance!', 'success');
  };

  // Subscribe premium
  const handleSubscribePremium = (planName: string, price: number) => {
    setUser((prev) => ({
      ...prev,
      isPremium: true
    }));
    triggerNotification(`Successfully subscribed to MaTE ${planName}! Unlimited free deliveries unlocked!`, 'success');
    setShowPremiumModal(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-350 bg-slate-50 text-slate-800 ${darkMode ? 'dark bg-slate-950 text-slate-100' : ''}`}>
      
      {/* -----------------------------------------------------------------------
          PUSH NOTIFICATION BANNER STACK
          ----------------------------------------------------------------------- */}
      <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none max-w-sm">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-3.5 rounded-2xl shadow-xl flex items-center gap-2 border text-xs sm:text-sm animate-fade-in pointer-events-auto ${
              n.type === 'success'
                ? 'bg-emerald-500 border-emerald-400 text-black font-extrabold'
                : 'bg-slate-900 border-slate-800 text-white font-medium'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>{n.message}</span>
          </div>
        ))}
      </div>

      {/* -----------------------------------------------------------------------
          NAVBAR HEADER BLOCK
          ----------------------------------------------------------------------- */}
      <nav className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-orange-600 rounded-lg flex items-center justify-center font-display font-black text-white text-sm shadow-sm">
              M
            </div>
            <div>
              <span className="font-display font-black text-base sm:text-lg text-orange-600 dark:text-orange-500">
                MaTE
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono text-slate-400 ml-1.5 border-l border-slate-200 dark:border-slate-800 pl-1.5">
                Your Campus Food Mate.
              </span>
            </div>
          </div>

          {/* Quick Info & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-750 transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-orange-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            </button>

            {/* Offline Mode Switch */}
            <button
              onClick={() => {
                setIsOfflineMode(!isOfflineMode);
                triggerNotification(
                  !isOfflineMode ? 'Hostel internet lost! Opening Samosa Run game!' : 'Network back online!',
                  'info'
                );
              }}
              className={`p-1.5 rounded-lg flex items-center gap-1 text-[10px] font-mono border transition-all ${
                isOfflineMode
                  ? 'bg-red-500/10 border-red-500/30 text-red-500 animate-pulse'
                  : 'bg-slate-100 dark:bg-slate-800 border-transparent text-slate-400'
              }`}
              title={t.offlineMode}
            >
              <WifiOff className="w-3.5 h-3.5" />
              <span className="hidden md:inline">OFFLINE PLAY</span>
            </button>

            {/* Loyalty points */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg border border-slate-200/50 dark:border-slate-750">
              <Award className="w-3 h-3 text-orange-500" />
              <div className="text-left font-mono">
                <span className="text-[7px] text-slate-400 block tracking-tight uppercase leading-none">PTS</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-850 dark:text-white leading-none block mt-0.5">
                  {user.loyaltyPoints}
                </span>
              </div>
            </div>

            {/* User credentials Profile */}
            {user.isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div
                  onClick={() => setShowLoginModal(true)}
                  className="h-7 w-7 rounded-full bg-slate-100 dark:bg-slate-800 border border-orange-500 flex items-center justify-center cursor-pointer hover:border-orange-600 transition-colors"
                  title="Modify Hostel delivery spot"
                >
                  <span className="text-xs font-extrabold text-slate-800 dark:text-white">
                    {user.name.charAt(0)}
                  </span>
                </div>
                <div className="hidden xl:block text-left text-[10px]">
                  <b className="text-slate-800 dark:text-white block font-sans leading-none">{user.name}</b>
                  <span className="text-slate-400 font-mono text-[8px] block mt-0.5">
                    {user.hostel.split(' ')[0]} Room {user.room}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setUser((prev) => ({ ...prev, isLoggedIn: false }));
                    triggerNotification('Logged out of campus meal pass!');
                  }}
                  className="p-1 text-slate-300 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-2.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 transition-all"
              >
                <UserCheck className="w-3.5 h-3.5" /> Login Pass
              </button>
            )}

          </div>

        </div>
      </nav>

      {/* -----------------------------------------------------------------------
          OFFLINE DINO MINI-GAME VIEW OVERRIDE
          ----------------------------------------------------------------------- */}
      {isOfflineMode ? (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl max-w-sm mx-auto flex items-center gap-2 text-xs mb-6 text-slate-300 justify-center">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span>Currently playing offline mode. Click below to reconnect.</span>
            <button
              onClick={() => setIsOfflineMode(false)}
              className="px-2 py-1 bg-amber-500 text-black font-bold rounded-lg text-[10px]"
            >
              Go Online
            </button>
          </div>
          <OfflineGame />
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* Sub-tabs selection header */}
          <div className="flex gap-3 border-b border-slate-200 dark:border-slate-800 mb-4 shrink-0 text-xs">
            <button
              onClick={() => { setActiveTab('home'); }}
              className={`pb-1.5 font-display font-bold text-xs border-b-2 transition-all ${
                activeTab === 'home'
                  ? 'border-orange-600 text-orange-600 dark:text-orange-500'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              🏡 Campus Bites Shop
            </button>
            <button
              onClick={() => { setActiveTab('plans'); }}
              className={`pb-1.5 font-display font-bold text-xs border-b-2 transition-all ${
                activeTab === 'plans'
                  ? 'border-orange-600 text-orange-600 dark:text-orange-500'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              📅 Semester Meal Plans
            </button>
            <button
              onClick={() => { setActiveTab('premium'); }}
              className={`pb-1.5 font-display font-bold text-xs border-b-2 transition-all ${
                activeTab === 'premium'
                  ? 'border-orange-600 text-orange-600 dark:text-orange-500'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              👑 MaTE Premium
            </button>
          </div>

          {/* -----------------------------------------------------------------------
              LIVE TRACKING OVERLAY CARD DISPLAY
              ----------------------------------------------------------------------- */}
          {activeLiveOrder && (
            <div className="mb-8 border border-amber-500/20 bg-amber-500/5 p-1 rounded-3xl">
              <div className="bg-slate-900 text-white p-3 px-6 rounded-t-2xl flex justify-between items-center text-xs">
                <span className="font-bold flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-green-500 rounded-full animate-ping"></span>
                  Active Delivery Status
                </span>
                <button
                  onClick={() => setActiveLiveOrder(null)}
                  className="text-slate-400 hover:text-white"
                >
                  Close Tracker
                </button>
              </div>
              <LiveTracking
                order={activeLiveOrder}
                onClose={() => setActiveLiveOrder(null)}
                currentWeather={weather}
                currentTraffic="Normal"
              />
            </div>
          )}

          {/* -----------------------------------------------------------------------
              VIEW 1: PLANS TAB
              ----------------------------------------------------------------------- */}
          {activeTab === 'plans' && (
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                  University Mess Alternative & Pre-orders
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Subscribe once to save big on weekly or monthly academic meal deliveries. Food delivered straight to hostel block lobbies.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MEAL_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-4 rounded-xl shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <span className="px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 border border-orange-100 dark:border-orange-900/40 text-orange-600 dark:text-orange-400 text-[9px] font-bold font-mono rounded-md uppercase">
                        {plan.duration} Subscription
                      </span>
                      <h3 className="font-display font-extrabold text-sm text-slate-900 dark:text-white mt-2">
                        {plan.name}
                      </h3>
                      <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">{plan.description}</p>
                      
                      <div className="my-3 border-t border-slate-50 dark:border-slate-800/60 pt-3 space-y-1.5">
                        {plan.features.map((feat, idx) => (
                          <div key={idx} className="flex gap-1.5 items-center text-[11px] text-slate-500 dark:text-slate-400">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                          ₹{plan.price}
                        </span>
                        <span className="text-[10px] text-slate-400">/ block period</span>
                      </div>
                      
                      <button
                        onClick={() => {
                          alert(`Pre-ordering meal plan "${plan.name}"! Complete payment with pocket balance.`);
                          setUser((prev) => ({
                            ...prev,
                            walletBalance: Math.max(0, prev.walletBalance - plan.price),
                            loyaltyPoints: prev.loyaltyPoints + 30
                          }));
                          triggerNotification(`Subscribed to ${plan.name}! Check delivery times.`);
                        }}
                        className="w-full py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg text-xs transition-all shadow-xs"
                      >
                        Buy Semester Pass
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------------
              VIEW 2: PREMIUM TAB
              ----------------------------------------------------------------------- */}
          {activeTab === 'premium' && (
            <PremiumMembership user={user} onSubscribe={handleSubscribePremium} />
          )}

          {/* -----------------------------------------------------------------------
              VIEW 3: MAIN HOME SHOP TAB
              ----------------------------------------------------------------------- */}
          {activeTab === 'home' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              
              {/* Main Content Area (9 Columns) */}
              <div className="lg:col-span-8 space-y-4">
                
                {/* -----------------------------------------------------------------
                    FESTIVAL / SEASONAL BANNER STACK
                    ----------------------------------------------------------------- */}
                <div className={`bg-gradient-to-r ${activeFestival.bgGradient} p-4 sm:p-4.5 rounded-xl text-white relative overflow-hidden transition-all duration-500 shadow-xs`}>
                  {/* Floating backdrop decoration icon */}
                  <span className="absolute -right-4 -bottom-4 text-8xl opacity-10 font-sans pointer-events-none select-none">
                    {activeFestival.icon}
                  </span>

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="space-y-0.5">
                      <div className="inline-flex items-center gap-1.5 bg-white/20 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wide">
                        <span>{activeFestival.icon}</span> FESTIVAL SPECIALS ACTIVE
                      </div>
                      <h3 className="font-display font-black text-base sm:text-lg tracking-tight mt-1">
                        {activeFestival.bannerTitle}
                      </h3>
                      <p className="text-white/85 text-[11px] max-w-md">
                        {activeFestival.bannerSubtitle}
                      </p>
                    </div>

                    {/* Quick switch between festivals to inspect UI */}
                    <div className="bg-black/20 p-2 rounded-xl shrink-0 flex flex-col items-start gap-1">
                      <span className="text-[8px] font-mono text-white/70 block uppercase font-bold">
                        Change Festival Vibe
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {FESTIVALS.map((fest, idx) => (
                          <button
                            key={fest.id}
                            onClick={() => setCurrentFestivalIdx(idx)}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-bold font-mono transition-colors ${
                              currentFestivalIdx === idx ? 'bg-orange-500 text-white' : 'bg-white/10 hover:bg-white/20'
                            }`}
                          >
                            {fest.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    HERO SEARCH BANNER
                    ----------------------------------------------------------------- */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-850 p-4 sm:p-5 rounded-xl space-y-3 shadow-xs transition-colors">
                  <div className="space-y-0.5">
                    <h2 className="font-display font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">
                      {t.heroTitle}
                    </h2>
                    <p className="text-slate-400 text-[11px] sm:text-xs">
                      {t.heroSubtitle}
                    </p>
                  </div>

                  {/* Large Input Box with search button */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full pl-10 pr-20 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-16 top-1.5 px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded-md text-[9px] text-slate-500"
                      >
                        Clear
                      </button>
                    )}
                    <button className="absolute right-1.5 top-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-md text-xs sm:text-sm shadow-xs transition-colors">
                      Go
                    </button>
                  </div>

                  {/* Weather and Time system contextual filters */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-50 dark:border-slate-800/60 text-xs">
                    
                    {/* Time period override simulator */}
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-mono text-[9px] font-bold">TIME LOCK:</span>
                      <div className="flex gap-0.5 bg-slate-50 dark:bg-slate-950 p-0.5 rounded-lg border border-slate-100 dark:border-slate-850">
                        {[
                          { id: 'breakfast', name: '🌅 AM' },
                          { id: 'lunch', name: '☀ Noon' },
                          { id: 'snacks', name: '🌇 PM' },
                          { id: 'dinner', name: '🌙 Night' },
                          { id: 'latenight', name: '🌃 Late' }
                        ].map((time) => (
                          <button
                            key={time.id}
                            onClick={() => {
                              setTimeOverride(time.id);
                              triggerNotification(`Time set to ${time.id.toUpperCase()} cravings!`);
                            }}
                            className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold font-mono transition-colors ${
                              activeTimeOfDay === time.id
                                ? 'bg-orange-600 text-white'
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                            }`}
                          >
                            {time.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Weather Simulator Override */}
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-mono text-[9px] font-bold">WEATHER:</span>
                      <div className="flex gap-0.5 bg-slate-50 dark:bg-slate-950 p-0.5 rounded-lg border border-slate-100 dark:border-slate-850">
                        {['Clear', 'Rainy', 'Hot', 'Cold'].map((w) => (
                          <button
                            key={w}
                            onClick={() => {
                              setWeather(w as any);
                              triggerNotification(`Weather set to ${w}! AI will recommend specific items.`, 'info');
                            }}
                            className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold font-mono transition-colors ${
                              weather === w
                                ? 'bg-orange-600 text-white'
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                            }`}
                          >
                            {w === 'Clear' ? '☀️' : w === 'Rainy' ? '🌧️' : w === 'Hot' ? '🔥' : '❄️'} {w}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    QUICK CATEGORIES
                    ----------------------------------------------------------------- */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[9px] font-bold font-mono tracking-widest text-slate-400 uppercase">
                      {t.categories}
                    </span>
                    {selectedCategory && (
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className="text-orange-600 dark:text-orange-400 font-bold"
                      >
                        Reset Selection
                      </button>
                    )}
                  </div>

                  <div className="flex gap-1.5 overflow-x-auto pb-1.5 shrink-0">
                    {CATEGORIES.map((cat) => {
                      const isSelected = selectedCategory === cat.name;
                      return (
                        <button
                          key={cat.name}
                          onClick={() => {
                            setSelectedCategory(isSelected ? null : cat.name);
                            triggerNotification(
                              isSelected ? 'Cleared category filter' : `Filtering by ${cat.name}`
                            );
                          }}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all shrink-0 ${
                            isSelected
                              ? 'bg-orange-600 border-orange-500 text-white font-extrabold shadow-xs'
                              : 'bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-orange-200 hover:text-orange-600'
                          }`}
                        >
                          <span>{cat.icon}</span>
                          <span>{cat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    SMART FILTER CONTROLS
                    ----------------------------------------------------------------- */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-3 rounded-xl space-y-2 shadow-xs text-xs transition-colors">
                  <div className="flex justify-between items-center">
                    <span className="font-bold font-display text-slate-900 dark:text-white flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                      Smart Student Filters
                    </span>
                    <button
                      onClick={() => {
                        setFilterVegOnly(false);
                        setFilterPriceLimit(null);
                        setFilterDiscountOnly(false);
                        setFilterHealthyOnly(false);
                        setFilterSpicyLevel(null);
                        setFilterDistanceLimit(null);
                        triggerNotification('Cleared all smart filters');
                      }}
                      className="text-slate-400 font-mono text-[9px] font-bold"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* Horizontal pill list of toggles */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    
                    {/* Veg only switch */}
                    <button
                      onClick={() => setFilterVegOnly(!filterVegOnly)}
                      className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-all ${
                        filterVegOnly
                          ? 'bg-green-600 border-green-500 text-white font-extrabold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      🟢 Veg Only
                    </button>

                    {/* Price limits toggles */}
                    {['Under 50', 'Under 100', 'Under 200'].map((priceText, idx) => {
                      const priceLimit = idx === 0 ? 50 : idx === 1 ? 100 : 200;
                      const isSelected = filterPriceLimit === priceLimit;
                      return (
                        <button
                          key={priceText}
                          onClick={() => setFilterPriceLimit(isSelected ? null : priceLimit)}
                          className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-all ${
                            isSelected
                              ? 'bg-orange-600 border-orange-500 text-white font-extrabold'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          ₹ {priceText}
                        </button>
                      );
                    })}

                    {/* Discount switch */}
                    <button
                      onClick={() => setFilterDiscountOnly(!filterDiscountOnly)}
                      className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-all ${
                        filterDiscountOnly
                          ? 'bg-orange-600 border-orange-500 text-white font-extrabold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-850 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      🏷️ BOGO & Combos
                    </button>

                    {/* Healthy Only */}
                    <button
                      onClick={() => setFilterHealthyOnly(!filterHealthyOnly)}
                      className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-all ${
                        filterHealthyOnly
                          ? 'bg-emerald-600 border-emerald-500 text-white font-extrabold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-855 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      🥗 High Protein / Calories
                    </button>

                    {/* Near Hostel limits (Distance limit < 0.5km) */}
                    <button
                      onClick={() => setFilterDistanceLimit(filterDistanceLimit === 0.5 ? null : 0.5)}
                      className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-all ${
                        filterDistanceLimit === 0.5
                          ? 'bg-orange-600 border-orange-500 text-white font-extrabold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-850 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      📍 Nearest (Under 500m)
                    </button>

                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    TIME-BASED SUBSECTION SHOWCASE
                    ----------------------------------------------------------------- */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-orange-500" />
                    <span className="font-display font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                      {activeTimeOfDay === 'breakfast' && t.timeBreakfast}
                      {activeTimeOfDay === 'lunch' && t.timeLunch}
                      {activeTimeOfDay === 'snacks' && t.timeSnacks}
                      {activeTimeOfDay === 'dinner' && t.timeDinner}
                      {activeTimeOfDay === 'latenight' && t.timeLatenight}
                    </span>
                  </div>

                  {filteredFoods.length === 0 ? (
                    <div className="p-6 text-center bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-xl shadow-xs">
                      <p className="text-slate-400 text-xs">No specific foods fit the exact combination of filters!</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory(null);
                          setFilterVegOnly(false);
                          setFilterPriceLimit(null);
                        }}
                        className="text-orange-600 dark:text-orange-400 font-bold text-xs mt-2.5 underline block mx-auto"
                      >
                        Reset Search & Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {filteredFoods.map((food) => {
                        const isFav = wishlist.includes(food.id);
                        return (
                          <div
                            key={food.id}
                            className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-xl p-3 flex gap-3 shadow-xs hover:border-orange-300 dark:hover:border-orange-500/30 transition-all relative"
                          >
                            {/* Tags layer (veg, price promo) */}
                            <div className="absolute top-2 left-2 flex flex-col gap-0.5 z-10">
                              <span
                                className={`px-1 py-0.5 rounded text-[8px] font-bold font-mono shadow-xs ${
                                  food.isVeg
                                    ? 'bg-green-600/10 text-green-600 border border-green-500/30'
                                    : 'bg-red-600/10 text-red-500 border border-red-500/30'
                                }`}
                              >
                                {food.isVeg ? 'VEG' : 'NON-VEG'}
                              </span>
                              {food.buy1get1 && (
                                <span className="bg-orange-600 text-white text-[8px] font-bold font-mono px-1 py-0.5 rounded shadow-xs">
                                  BOGO
                                </span>
                              )}
                              {food.comboOffer && (
                                <span className="bg-orange-600 text-white text-[8px] font-bold font-mono px-1 py-0.5 rounded shadow-xs">
                                  COMBO
                                </span>
                              )}
                            </div>

                            {/* Fav Heart Button */}
                            <button
                              onClick={() => {
                                if (isFav) {
                                  setWishlist((prev) => prev.filter((id) => id !== food.id));
                                  triggerNotification('Removed from favorites');
                                } else {
                                  setWishlist((prev) => [...prev, food.id]);
                                  triggerNotification('Saved to favorites!', 'success');
                                }
                              }}
                              className="absolute top-2 right-2 p-1 bg-white/90 dark:bg-slate-950/90 rounded-full shadow-xs hover:scale-105 transition-transform z-10"
                            >
                              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
                            </button>

                            {/* Food Picture */}
                            <img
                              src={food.image}
                              alt={food.name}
                              referrerPolicy="no-referrer"
                              className="w-20 h-20 rounded-lg object-cover shrink-0 bg-slate-50"
                            />

                            {/* Details Column */}
                            <div className="flex-1 flex flex-col justify-between min-w-0">
                              <div>
                                <span className="text-[9px] text-orange-600 dark:text-orange-400 font-bold font-mono tracking-wide uppercase">
                                  {food.restaurantName}
                                </span>
                                <h3 className="font-display font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                                  {food.name}
                                </h3>
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate-2-lines leading-tight mt-0.5">
                                  {food.description}
                                </p>
                              </div>

                              <div className="flex justify-between items-center pt-1.5">
                                <div className="font-mono">
                                  <span className="text-xs sm:text-sm font-bold text-slate-850 dark:text-white">
                                    ₹{food.price}
                                  </span>
                                  {food.originalPrice && (
                                    <span className="text-[9px] text-slate-400 line-through ml-1">
                                      ₹{food.originalPrice}
                                    </span>
                                  )}
                                </div>

                                <button
                                  onClick={() => handleAddToCart(food)}
                                  className="px-2 py-0.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-md text-[11px] transition-all"
                                >
                                  + Bag
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* -----------------------------------------------------------------
                    NEARBY HOTEL OFFERS SECTION
                    ----------------------------------------------------------------- */}
                <div className="space-y-3">
                  <span className="text-[9px] font-bold font-mono tracking-widest text-slate-400 uppercase">
                    {t.nearbyOffers}
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {RESTAURANTS.map((rest) => (
                      <div
                        key={rest.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs"
                      >
                        <div className="relative h-24 bg-slate-100">
                          <img
                            src={rest.image}
                            alt={rest.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                          
                          {/* Distance badges inside picture card */}
                          <div className="absolute bottom-1.5 left-2.5 text-white flex flex-col items-start">
                            <h4 className="font-display font-extrabold text-xs sm:text-sm">{rest.name}</h4>
                            <span className="text-[9px] text-slate-300 font-mono">
                              📍 {rest.distance} km away | 🛵 {rest.deliveryTime} mins | ⭐ {rest.rating}
                            </span>
                          </div>
                        </div>

                        <div className="p-3 space-y-2">
                          {/* Offers list */}
                          <div className="space-y-1">
                            {rest.offers.map((offer, idx) => (
                              <div
                                key={idx}
                                className="bg-orange-50/50 dark:bg-orange-950/10 border border-orange-100/60 dark:border-orange-900/30 p-1.5 rounded-lg flex justify-between items-center text-[10px]"
                              >
                                <div>
                                  <b className="text-orange-600 dark:text-orange-400 block font-bold">{offer.title}</b>
                                  <span className="text-slate-400 block text-[8px]">{offer.description}</span>
                                </div>
                                <button
                                  onClick={() => {
                                    setAppliedPromo(offer.code || 'CAMPUS_OFFER');
                                    setPromoDiscount(offer.type === 'FLAT' ? 20 : 15);
                                    triggerNotification(`Claimed promo code ${offer.code || 'CAMPUS_OFFER'}!`, 'success');
                                  }}
                                  className="px-2 py-0.5 bg-orange-600 text-white font-bold rounded-md text-[8px] shadow-xs hover:bg-orange-700 transition-colors"
                                >
                                  Claim
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    AI PERSONALIZED RECOMMENDATIONS (WEATHER + TIME BASED)
                    ----------------------------------------------------------------- */}
                <div className="bg-gradient-to-r from-orange-500/5 via-orange-600/5 to-slate-900/5 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800 space-y-3 shadow-xs">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-orange-500" />
                    <div>
                      <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white">
                        AI Personalized Recommendations for {user.name}
                      </h4>
                      <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
                        Matches weather ({weather}) and time ({activeTimeOfDay})
                      </span>
                    </div>
                  </div>

                  {/* Weather recommended items list */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {weatherRecommendedFoods.slice(0, 3).map((food) => (
                      <div
                        key={food.id}
                        className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-200/60 dark:border-slate-700/60 shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <img
                            src={food.image}
                            alt={food.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-16 rounded-md object-cover"
                          />
                          <h5 className="font-bold text-[10px] text-slate-900 dark:text-white mt-1.5 truncate">
                            {food.name}
                          </h5>
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 block font-mono">
                            {food.category}
                          </span>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-1.5 border-t border-slate-50 dark:border-slate-700/40">
                          <span className="text-[10px] font-bold">₹{food.price}</span>
                          <button
                            onClick={() => handleAddToCart(food)}
                            className="px-1.5 py-0.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded text-[9px] shadow-xs"
                          >
                            + Bag
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* -----------------------------------------------------------------
                  RIGHT COLUMN: CART & ACTIONS (4 Columns)
                  ----------------------------------------------------------------- */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Cart display box */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-5 shadow-sm transition-colors sticky top-20">
                  <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-50 dark:border-slate-800/60">
                    <h3 className="font-display font-extrabold text-sm tracking-tight flex items-center gap-1.5">
                      <ShoppingCart className="w-4 h-4 text-amber-500" />
                      {t.activeCart}
                    </h3>
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-mono text-slate-500">
                      {cart.length} items
                    </span>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-10">
                      <div className="text-3xl mb-2">🛍️</div>
                      <p className="text-xs text-slate-400">Your campus food bag is empty.</p>
                      <button
                        onClick={() => handleAddToCart(FOOD_ITEMS[0])}
                        className="text-amber-500 text-[11px] font-bold mt-2 hover:underline"
                      >
                        Quick add Veg Club Sandwich
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* List of items */}
                      <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                        {cart.map((c, idx) => (
                          <div key={idx} className="flex gap-3 justify-between items-start text-xs">
                            <div className="min-w-0 flex-1">
                              <h4 className="font-bold text-slate-900 dark:text-white truncate">
                                {c.item.name}
                              </h4>
                              <span className="text-[9px] text-amber-600 font-mono block">
                                {c.item.restaurantName}
                              </span>
                              {c.customInstructions && (
                                <span className="text-[10px] text-slate-400 block font-mono bg-slate-50 dark:bg-slate-950 px-1.5 py-0.5 rounded mt-0.5">
                                  💡 {c.customInstructions}
                                </span>
                              )}
                            </div>

                            <div className="text-right shrink-0">
                              <span className="font-mono font-bold block">
                                ₹{c.item.price * c.quantity}
                              </span>
                              <div className="flex items-center gap-1.5 mt-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg justify-end">
                                <button
                                  onClick={() => updateCartQty(idx, -1)}
                                  className="h-4.5 w-4.5 bg-white dark:bg-slate-900 rounded font-bold text-[10px] flex items-center justify-center text-slate-400 hover:text-black"
                                >
                                  -
                                </button>
                                <span className="text-[10px] font-mono px-1">{c.quantity}</span>
                                <button
                                  onClick={() => updateCartQty(idx, 1)}
                                  className="h-4.5 w-4.5 bg-white dark:bg-slate-900 rounded font-bold text-[10px] flex items-center justify-center text-slate-400 hover:text-black"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Split bill / Group Ordering simulator trigger */}
                      <button
                        onClick={() => {
                          setShowGroupOrder(true);
                          triggerNotification('Simulating hostel block group bill split!');
                        }}
                        className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-indigo-600 dark:text-amber-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 border border-indigo-100 dark:border-slate-700 transition-colors"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        {t.groupOrderBtn}
                      </button>

                      {/* Promo Code area */}
                      <div className="flex gap-1.5 pt-2 border-t border-slate-50 dark:border-slate-800/60">
                        <input
                          type="text"
                          placeholder="PROMO CODE"
                          value={appliedPromo || ''}
                          onChange={(e) => setAppliedPromo(e.target.value.toUpperCase())}
                          className="flex-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-[10px] font-mono focus:outline-none"
                        />
                        <button
                          onClick={() => {
                            if (appliedPromo) {
                              setPromoDiscount(15);
                              triggerNotification('Promo code applied!', 'success');
                            }
                          }}
                          className="px-3 bg-slate-900 dark:bg-slate-800 text-amber-400 rounded-xl text-[10px] font-mono font-bold"
                        >
                          APPLY
                        </button>
                      </div>

                      {/* Price split totals list */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-50 dark:border-slate-800/60 font-mono text-[11px]">
                        <div className="flex justify-between text-slate-400">
                          <span>Subtotal:</span>
                          <span>₹{cartSubtotal}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Campus Rider Fee:</span>
                          <span>{user.isPremium ? <b className="text-emerald-500">FREE</b> : `₹${deliveryFee}`}</span>
                        </div>
                        {appliedPromo && (
                          <div className="flex justify-between text-rose-500 font-bold">
                            <span>Promo Discount:</span>
                            <span>- ₹{savingsAmount}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-xs font-black pt-1.5 border-t border-slate-50 dark:border-slate-800/40 text-slate-900 dark:text-white">
                          <span>FINAL BILL:</span>
                          <span>₹{cartTotal}</span>
                        </div>
                      </div>

                      {/* Payment Methods selector */}
                      <div className="pt-2">
                        <label className="text-[9px] font-bold font-mono text-slate-400 uppercase block mb-1.5">
                          PAYMENT METHOD
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {[
                            { id: 'cod', label: 'Cash / COD' },
                            { id: 'upi', label: 'UPI QR' }
                          ].map((pay) => (
                            <button
                              key={pay.id}
                              type="button"
                              onClick={() => setSelectedPaymentMethod(pay.id as any)}
                              className={`py-1.5 rounded-lg text-[9px] font-bold font-mono border text-center transition-all ${
                                selectedPaymentMethod === pay.id
                                  ? 'bg-amber-500 border-amber-400 text-black'
                                  : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-400'
                              }`}
                            >
                              {pay.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Checkout button */}
                      <button
                        onClick={handleCheckout}
                        className="w-full mt-3 py-3 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-black font-extrabold rounded-xl transition-all shadow-lg hover:shadow-orange-500/20 text-xs sm:text-sm"
                      >
                        {t.checkoutBtn} (₹{cartTotal})
                      </button>
                    </div>
                  )}
                </div>

                {/* FAQ quick block */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-5 shadow-sm text-xs space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white">Campus FAQ Help</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    🙋‍♂️ <b>Hostel deliveries:</b> Riders drop off packages at lobby collection points. Keep your phone active to receive verification codes.
                  </p>
                </div>

              </div>

            </div>
          )}

        </main>
      )}

      {/* -----------------------------------------------------------------------
          FLOATING AI CHAT BOT TRIGGER ACTION BUTTON
          ----------------------------------------------------------------------- */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        
        {showChatbot && (
          <div className="w-[320px] sm:w-[360px] pointer-events-auto">
            <div className="relative">
              <button
                onClick={() => setShowChatbot(false)}
                className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-slate-900 dark:bg-slate-800 border border-slate-850 text-white font-extrabold flex items-center justify-center shadow-lg text-xs hover:bg-slate-800"
              >
                ✕
              </button>
              <AiChatbot
                onAddFoodToCart={(food) => handleAddToCart(food)}
                userBudget={150}
                userHostel={user.hostel}
                currentWeather={weather}
                currentTimeOfDay={activeTimeOfDay}
              />
            </div>
          </div>
        )}

        <button
          onClick={() => {
            setShowChatbot(!showChatbot);
            triggerNotification('Opening MaTE AI chatbot assistance!', 'info');
          }}
          className="p-4 bg-gradient-to-r from-amber-500 to-rose-500 text-black font-extrabold rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all pointer-events-auto flex items-center gap-1.5 text-xs sm:text-sm"
          title="Open AI companion"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Ask MaTE AI</span>
        </button>
      </div>

      {/* -----------------------------------------------------------------------
          LOGIN MODAL SHEET
          ----------------------------------------------------------------------- */}
      {showLoginModal && (
        <LoginModal
          onLoginSuccess={(updatedUser) => {
            setUser(updatedUser);
            triggerNotification(`Welcome back, ${updatedUser.name}! Campus Pass verified.`, 'success');
          }}
          onClose={() => setShowLoginModal(false)}
          currentLanguage={user.language}
          onLanguageChange={(lang) => {
            setUser((prev) => ({ ...prev, language: lang }));
            triggerNotification(`Language set to ${lang.toUpperCase()}`);
          }}
        />
      )}

      {/* -----------------------------------------------------------------------
          GROUP ORDER MODAL SHEET
          ----------------------------------------------------------------------- */}
      {showGroupOrder && (
        <GroupOrder
          onAddGroupItemsToCart={handleAddGroupItems}
          onClose={() => setShowGroupOrder(false)}
        />
      )}

      {/* -----------------------------------------------------------------------
          FOOTER COPYRIGHT BLOCK
          ----------------------------------------------------------------------- */}
      <footer className="mt-20 border-t border-slate-100 dark:border-slate-850/60 py-10 bg-white dark:bg-slate-950 text-center text-xs text-slate-400 dark:text-slate-500 transition-colors">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <div className="flex justify-center gap-3 text-sm">
            <span>🍔</span>
            <span>🍕</span>
            <span>🍛</span>
            <span>🍩</span>
          </div>
          <p className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300">
            MaTE - Your Campus. Your Food. Your Mate.
          </p>
          <p className="max-w-md mx-auto leading-relaxed">
            Designed specifically for hosteliers and university dorm dwellers. Fast campus routing optimized by Google Gemini.
          </p>
          <div className="pt-2 border-t border-slate-50 dark:border-slate-900/60 flex justify-center gap-6">
            <button onClick={() => alert('Campus security coordinates: Main Gate lobby collection')} className="hover:underline">Campus Delivery Guidelines</button>
            <button onClick={() => alert('Support line: support@matecampus.com')} className="hover:underline">Contact Admin</button>
          </div>
          <p className="font-mono text-[9px] text-slate-500 pt-3">
            © {new Date().getFullYear()} MaTE Food Delivery Network Inc. All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
