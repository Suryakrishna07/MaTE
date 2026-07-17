import { Restaurant, FoodItem, MealPlan } from './types';

export const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' }
];

export const CAMPUS_BUILDINGS = [
  'Main Academic Block (MAB)',
  'Ramanujan Science Center',
  'Aryabhata IT Tower',
  'Sir CV Raman Lab Complex',
  'Campus Central Library',
  'Sardar Patel Auditorium',
  'University Admin Block',
  'Campus Sports Complex',
  'Students Union Center'
];

export const HOSTELS = [
  { name: 'Aryabhata Hostel', blocks: ['A-Block', 'B-Block', 'C-Block'] },
  { name: 'Chanakya Hostel', blocks: ['H1-Block', 'H2-Block'] },
  { name: 'CV Raman PG Residency', blocks: ['Block-I', 'Block-II'] },
  { name: 'Sarojini Naidu Girls Hostel', blocks: ['Main Wing', 'Annexe Wing'] },
  { name: 'Kalpana Chawla PG Girls Hostel', blocks: ['East Wing', 'West Wing'] },
  { name: 'Tagore International House', blocks: ['Global Block', 'Standard Block'] }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: 'Campus Bistro & Grill',
    rating: 4.5,
    distance: 0.3, // very close to hostels
    deliveryTime: 12,
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&q=80',
    cuisines: ['Burgers', 'Sandwiches', 'Snacks', 'Beverages'],
    isPopular: true,
    lat: 12.9716,
    lng: 77.5946,
    offers: [
      { type: 'FLAT', title: 'Student Special 20% OFF', description: 'Flat 20% off for all hostelites', code: 'HOSTEL20' },
      { type: 'BOGO', title: 'Buy 1 Get 1 on Burgers', description: 'Valid on chicken & veg classic burgers', code: 'CAMPUSBOGO' }
    ]
  },
  {
    id: 'rest-2',
    name: 'Backgate Biryani House',
    rating: 4.3,
    distance: 0.8,
    deliveryTime: 18,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&q=80',
    cuisines: ['Biryani', 'Arabian', 'North Indian'],
    isPopular: true,
    lat: 12.9720,
    lng: 77.5950,
    offers: [
      { type: 'COMBO', title: 'Mandi & Coke Feast Combo', description: 'Mandi feast with free soft drinks', code: 'MANDIFEAST' },
      { type: 'FREE_DELIVERY', title: 'Free Delivery inside Campus', description: 'On orders above ₹150', code: 'FREECAMPUS' }
    ]
  },
  {
    id: 'rest-3',
    name: 'Tech Tower Pizzeria',
    rating: 4.6,
    distance: 0.5,
    deliveryTime: 15,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    cuisines: ['Pizza', 'Chinese', 'Beverages'],
    lat: 12.9710,
    lng: 77.5935,
    offers: [
      { type: 'FLAT', title: 'Flat ₹50 Off', description: 'On any large pizza', code: 'PIZZA50' },
      { type: 'FREE_DRINK', title: 'Free Pepsi (250ml)', description: 'On orders above ₹199', code: 'COKECRAVE' }
    ]
  },
  {
    id: 'rest-4',
    name: 'South Campus Mess Alternate',
    rating: 4.2,
    distance: 0.2, // closest alternative to daily hostel mess
    deliveryTime: 10,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500&q=80',
    cuisines: ['South Indian', 'Meals', 'Healthy Food'],
    isPopular: true,
    lat: 12.9725,
    lng: 77.5940,
    offers: [
      { type: 'FLAT', title: 'Daily Thali flat ₹15 Off', description: 'Affordable home style daily meals', code: 'MESSOUT' },
      { type: 'COMBO', title: 'Mini Thali + Butter Milk Combo', description: 'Just at ₹80 only', code: 'BUDGETTHALI' }
    ]
  },
  {
    id: 'rest-5',
    name: 'Al-Madina Arabian Delight',
    rating: 4.4,
    distance: 1.2,
    deliveryTime: 22,
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e9a?w=500&q=80',
    cuisines: ['Shawarma', 'Arabian', 'Seafood'],
    lat: 12.9735,
    lng: 77.5960,
    offers: [
      { type: 'BOGO', title: 'Buy 1 Get 1 on Shawarma Roll', description: 'Every Thursday & Sunday late nights', code: 'SHAWARMABOGO' }
    ]
  },
  {
    id: 'rest-6',
    name: 'The Sweet Spot Bakery & Desserts',
    rating: 4.7,
    distance: 0.6,
    deliveryTime: 14,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=80',
    cuisines: ['Bakery', 'Desserts', 'Ice Cream', 'Beverages'],
    lat: 12.9712,
    lng: 77.5955,
    offers: [
      { type: 'FREE_DRINK', title: 'Free Hot Chocolate Shot', description: 'On purchase of any pastries', code: 'CHOCOLOVE' },
      { type: 'FLAT', title: 'Birthday Special 15% OFF', description: 'Get discount on birthday celebration cakes', code: 'CAKEDAY' }
    ]
  }
];

export const FOOD_ITEMS: FoodItem[] = [
  // rest-1: Campus Bistro
  {
    id: 'food-101',
    name: 'Hostel Special Veg Club Sandwich',
    price: 49,
    originalPrice: 65,
    description: 'Crispy, multi-layered loaded sandwich with farm-fresh veggies, local herbs, and student-favourite spicy green chutney.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80',
    category: 'Sandwiches',
    rating: 4.4,
    spicyLevel: 'mild',
    isVeg: true,
    isVegan: true,
    isHealthy: true,
    calories: 280,
    protein: 6,
    buy1get1: false,
    comboOffer: true,
    isTrending: true,
    mealTime: ['breakfast', 'snacks', 'latenight'],
    restaurantId: 'rest-1',
    restaurantName: 'Campus Bistro & Grill'
  },
  {
    id: 'food-102',
    name: 'Spicy Campus Chicken Burger',
    price: 99,
    originalPrice: 130,
    description: 'Crispy deep-fried chicken patty with spicy jalapeno sauce, crisp lettuce, cheese slice, served inside hot brioche buns.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    category: 'Burgers',
    rating: 4.6,
    spicyLevel: 'spicy',
    isVeg: false,
    calories: 450,
    protein: 22,
    buy1get1: true,
    comboOffer: false,
    isTrending: true,
    mealTime: ['lunch', 'dinner', 'latenight'],
    restaurantId: 'rest-1',
    restaurantName: 'Campus Bistro & Grill'
  },
  {
    id: 'food-103',
    name: 'Exam Night Masala Maggi',
    price: 39,
    originalPrice: 50,
    description: 'Standard late-night fuel: double masala Maggi with sweet corn, green peas, grated processed cheese, and magic seasoning.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80',
    category: 'Snacks',
    rating: 4.8,
    spicyLevel: 'spicy',
    isVeg: true,
    buy1get1: false,
    comboOffer: false,
    isNew: true,
    mealTime: ['snacks', 'latenight'],
    restaurantId: 'rest-1',
    restaurantName: 'Campus Bistro & Grill'
  },
  {
    id: 'food-104',
    name: 'Cold Coffee with Ice Cream',
    price: 49,
    originalPrice: 60,
    description: 'Blended dynamic coffee topped with rich vanilla ice cream, chocolate syrup drizzle - absolute heat reliever.',
    image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=500&q=80',
    category: 'Beverages',
    rating: 4.5,
    spicyLevel: 'none',
    isVeg: true,
    buy1get1: false,
    comboOffer: true,
    isTrending: true,
    mealTime: ['breakfast', 'snacks', 'latenight'],
    restaurantId: 'rest-1',
    restaurantName: 'Campus Bistro & Grill'
  },

  // rest-2: Backgate Biryani
  {
    id: 'food-201',
    name: 'Hyderabadi Dum Chicken Biryani',
    price: 149,
    originalPrice: 199,
    description: 'Fragrant basmati rice slow-cooked with tender, marinated chicken pieces in premium spices. Served with Mirchi ka Salan and raita.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80',
    category: 'Biryani',
    rating: 4.7,
    spicyLevel: 'spicy',
    isVeg: false,
    calories: 680,
    protein: 28,
    buy1get1: false,
    comboOffer: true,
    isTrending: true,
    mealTime: ['lunch', 'dinner'],
    restaurantId: 'rest-2',
    restaurantName: 'Backgate Biryani House'
  },
  {
    id: 'food-202',
    name: 'Egg Biryani (Double Egg)',
    price: 109,
    originalPrice: 140,
    description: 'Rich spiced biryani rice loaded with two boiled and sautéed eggs, crispy fried onions, fresh mint leaves.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80',
    category: 'Biryani',
    rating: 4.3,
    spicyLevel: 'mild',
    isVeg: false,
    calories: 520,
    protein: 16,
    buy1get1: false,
    comboOffer: false,
    mealTime: ['lunch', 'dinner', 'latenight'],
    restaurantId: 'rest-2',
    restaurantName: 'Backgate Biryani House'
  },
  {
    id: 'food-203',
    name: 'Kabab & Biryani Rice Combo',
    price: 189,
    originalPrice: 249,
    description: 'Juicy chicken seekh kababs (3 pcs) paired with a generous portion of dum biryani rice, fresh salad, mint green chutney.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&q=80',
    category: 'Biryani',
    rating: 4.5,
    spicyLevel: 'spicy',
    isVeg: false,
    comboOffer: true,
    mealTime: ['lunch', 'dinner'],
    restaurantId: 'rest-2',
    restaurantName: 'Backgate Biryani House'
  },

  // rest-3: Tech Tower Pizzeria
  {
    id: 'food-301',
    name: 'Budget Margherita Pizza (7 inch)',
    price: 99,
    originalPrice: 149,
    description: 'Classic cheese pizza made loaded with local mozzarella, sweet basil leaves, tangy home-made herb tomato sauce.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    category: 'Pizza',
    rating: 4.3,
    spicyLevel: 'none',
    isVeg: true,
    isHealthy: false,
    calories: 420,
    protein: 14,
    buy1get1: true,
    mealTime: ['lunch', 'dinner', 'latenight'],
    restaurantId: 'rest-3',
    restaurantName: 'Tech Tower Pizzeria'
  },
  {
    id: 'food-302',
    name: 'Vibrant Veggie Loaded Pizza',
    price: 179,
    originalPrice: 220,
    description: 'Golden crust topped with rich tomato base, bell peppers, golden corn, olives, red onions, extra mozzarella.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    category: 'Pizza',
    rating: 4.5,
    spicyLevel: 'mild',
    isVeg: true,
    comboOffer: true,
    mealTime: ['lunch', 'dinner'],
    restaurantId: 'rest-3',
    restaurantName: 'Tech Tower Pizzeria'
  },
  {
    id: 'food-303',
    name: 'Schezwan Fried Rice & Veg Manchurian',
    price: 119,
    originalPrice: 160,
    description: 'Spicy street-style schezwan rice with four crispy Manchurian balls swimming in hot soy garlic gravy.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80',
    category: 'Chinese',
    rating: 4.4,
    spicyLevel: 'extra',
    isVeg: true,
    mealTime: ['lunch', 'dinner', 'latenight'],
    restaurantId: 'rest-3',
    restaurantName: 'Tech Tower Pizzeria'
  },

  // rest-4: South Campus Mess Alternate
  {
    id: 'food-401',
    name: 'Mini Meals (Chappati & Veg Curry)',
    price: 45,
    originalPrice: 60,
    description: 'Daily mess savior! Two soft hand-rolled wheat chappatis served with dal fry, seasonal dry vegetable sabji, and pickle.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80',
    category: 'Meals',
    rating: 4.6,
    spicyLevel: 'mild',
    isVeg: true,
    isHealthy: true,
    calories: 320,
    protein: 10,
    buy1get1: false,
    comboOffer: false,
    isTrending: true,
    mealTime: ['breakfast', 'lunch', 'dinner'],
    restaurantId: 'rest-4',
    restaurantName: 'South Campus Mess Alternate'
  },
  {
    id: 'food-402',
    name: 'Premium South Indian Thali',
    price: 99,
    originalPrice: 130,
    description: 'Traditional heavy thali: Steaming hot rice, sambar, rasam, kootu curry, special papadum, pickle, fresh curd, and hot dessert.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500&q=80',
    category: 'Meals',
    rating: 4.7,
    spicyLevel: 'mild',
    isVeg: true,
    isHealthy: true,
    calories: 550,
    protein: 14,
    mealTime: ['lunch'],
    restaurantId: 'rest-4',
    restaurantName: 'South Campus Mess Alternate'
  },
  {
    id: 'food-403',
    name: 'Ghee Podi Masala Dosa',
    price: 69,
    originalPrice: 85,
    description: 'Super crispy thin rice-lentil crepe smeared with hand-pound red podi spice, home ghee, filled with hot potato masala.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&q=80',
    category: 'South Indian',
    rating: 4.8,
    spicyLevel: 'spicy',
    isVeg: true,
    mealTime: ['breakfast', 'snacks', 'latenight'],
    restaurantId: 'rest-4',
    restaurantName: 'South Campus Mess Alternate'
  },
  {
    id: 'food-404',
    name: 'Sprouted Moong Health Salad',
    price: 49,
    originalPrice: 60,
    description: 'Highly protein-packed boiled green moong sprouts tossed with lemon juice, cucumber, pomegranate, coriander, black salt.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
    category: 'Healthy Food',
    rating: 4.2,
    spicyLevel: 'none',
    isVeg: true,
    isVegan: true,
    isHealthy: true,
    calories: 140,
    protein: 12,
    mealTime: ['breakfast', 'snacks'],
    restaurantId: 'rest-4',
    restaurantName: 'South Campus Mess Alternate'
  },

  // rest-5: Al-Madina Arabian
  {
    id: 'food-501',
    name: 'Classic Chicken Shawarma Roll',
    price: 79,
    originalPrice: 110,
    description: 'Juicy, spice-marinated slow-roasted chicken shreds rolled inside khubz bread with thick garlic mayonnaise and pickles.',
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e9a?w=500&q=80',
    category: 'Shawarma',
    rating: 4.5,
    spicyLevel: 'mild',
    isVeg: false,
    buy1get1: true,
    mealTime: ['lunch', 'dinner', 'latenight'],
    restaurantId: 'rest-5',
    restaurantName: 'Al-Madina Arabian Delight'
  },
  {
    id: 'food-502',
    name: 'Arabian Mandi (Single Chicken piece)',
    price: 199,
    originalPrice: 260,
    description: 'Slow steamed Arabic rice cooked with authentic stock, spiced wood-grilled chicken leg quarter, served with hot tomato chutney.',
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e9a?w=500&q=80',
    category: 'Arabian',
    rating: 4.6,
    spicyLevel: 'none',
    isVeg: false,
    calories: 780,
    protein: 34,
    mealTime: ['lunch', 'dinner'],
    restaurantId: 'rest-5',
    restaurantName: 'Al-Madina Arabian Delight'
  },
  {
    id: 'food-503',
    name: 'Tawa Fish Fry (Boneless)',
    price: 189,
    originalPrice: 220,
    description: 'Local catch fresh sea-fish pieces marinated in red chili paste, lemon, curry leaves and flat-griddled till crispy gold.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80',
    category: 'Seafood',
    rating: 4.3,
    spicyLevel: 'spicy',
    isVeg: false,
    mealTime: ['lunch', 'dinner'],
    restaurantId: 'rest-5',
    restaurantName: 'Al-Madina Arabian Delight'
  },

  // rest-6: Sweet Spot Bakery
  {
    id: 'food-601',
    name: 'Chocolate Lava Overload Cake',
    price: 59,
    originalPrice: 80,
    description: 'Warm chocolate cake with a molten, oozing chocolate core. Prefect dessert therapy after exhausting quiz days.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=80',
    category: 'Desserts',
    rating: 4.9,
    spicyLevel: 'none',
    isVeg: true,
    isNew: true,
    mealTime: ['snacks', 'dinner', 'latenight'],
    restaurantId: 'rest-6',
    restaurantName: 'The Sweet Spot Bakery & Desserts'
  },
  {
    id: 'food-602',
    name: 'Butter Croissant (2 Pcs)',
    price: 79,
    originalPrice: 100,
    description: 'Flaky, buttery French laminated pastry freshly baked. Amazing companion to morning lectures.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80',
    category: 'Bakery',
    rating: 4.4,
    spicyLevel: 'none',
    isVeg: true,
    mealTime: ['breakfast', 'snacks'],
    restaurantId: 'rest-6',
    restaurantName: 'The Sweet Spot Bakery & Desserts'
  },
  {
    id: 'food-603',
    name: 'Triple Chocolate Chip Ice Cream Scoop',
    price: 45,
    originalPrice: 55,
    description: 'Gourmet dark chocolate ice cream loaded with white, milk, and dark chocolate chips - cold luxury under ₹50.',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace899?w=500&q=80',
    category: 'Ice Cream',
    rating: 4.7,
    spicyLevel: 'none',
    isVeg: true,
    isTrending: true,
    mealTime: ['lunch', 'snacks', 'dinner', 'latenight'],
    restaurantId: 'rest-6',
    restaurantName: 'The Sweet Spot Bakery & Desserts'
  }
];

export const MEAL_PLANS: MealPlan[] = [
  {
    id: 'plan-1',
    name: 'Daily Mess Alternative Plan',
    duration: 'weekly',
    price: 299,
    description: 'Bored of hostel mess? Get standard home-style meals delivered directly to your block alternate days.',
    features: ['3 Meals a week (Mon-Wed-Fri)', 'South / North Indian Thali customizable', 'Zero delivery charges', 'Priority campus drop-off'],
    mealsPerDay: 1
  },
  {
    id: 'plan-2',
    name: 'Exam Fuel Survival Pack',
    duration: 'weekly',
    price: 499,
    description: 'Tailored for university exams. Daily midnight snack + double espresso shot or energy drink delivered 11:30 PM.',
    features: ['Daily Late Night Delivery (11:30 PM)', 'Coffee / Energy drink + Warm Savoury/Sweet', 'Exam health tips & brain-booster items included', 'Quick block lobby delivery'],
    mealsPerDay: 1
  },
  {
    id: 'plan-3',
    name: 'Monthly Premium Campus Boarder Plan',
    duration: 'monthly',
    price: 1199,
    description: 'The ultimate subscription for non-mess students. One solid premium thali or rich biryani combo every single day.',
    features: ['Daily Lunch or Dinner', 'Custom selection from any partner restaurants', 'Free dessert on weekend orders', 'Save up to 40% on single menu prices', 'Free priority doorstep block lobby drops'],
    mealsPerDay: 1
  }
];

export const FESTIVALS = [
  {
    id: 'onam',
    name: 'Onam',
    bannerTitle: '🌸 Happy Onam Festival Specials!',
    bannerSubtitle: 'Savor traditional Onam Sadya, Sweet Payasam & authentic Kerala campus delicacies!',
    items: ['Premium South Indian Thali'],
    bgGradient: 'from-amber-500 to-emerald-600',
    icon: '🌸'
  },
  {
    id: 'ramadan',
    name: 'Ramadan',
    bannerTitle: '🌙 Ramadan Kareem Mubarak!',
    bannerSubtitle: 'Break your fast with nutritious Iftar Combos, rich Mandi & authentic Haleem drops!',
    items: ['Arabian Mandi (Single Chicken piece)', 'Classic Chicken Shawarma Roll'],
    bgGradient: 'from-indigo-900 via-purple-900 to-slate-900',
    icon: '🌙'
  },
  {
    id: 'diwali',
    name: 'Diwali',
    bannerTitle: '🪔 Sparkling Diwali Feast!',
    bannerSubtitle: 'Spread sweetness and lights across the campus blocks. Special festive discount on all desserts!',
    items: ['Chocolate Lava Overload Cake', 'Triple Chocolate Chip Ice Cream Scoop'],
    bgGradient: 'from-orange-500 via-rose-600 to-amber-500',
    icon: '🪔'
  },
  {
    id: 'christmas',
    name: 'Christmas',
    bannerTitle: '🎄 Jolly Christmas Bells are Ringing!',
    bannerSubtitle: 'Warm up during study vacations. Special cakes, roasted delights, and Christmas hot beverages!',
    items: ['Butter Croissant (2 Pcs)', 'Chocolate Lava Overload Cake'],
    bgGradient: 'from-red-600 to-emerald-700',
    icon: '🎄'
  }
];

export const CAMPUS_PICKUP_POINTS = [
  { name: 'Hostel Block A Lobby', delayFactor: 1.0 },
  { name: 'Hostel Block B Canopy', delayFactor: 1.1 },
  { name: 'Girls Hostel Main Gate security point', delayFactor: 1.2 },
  { name: 'Main Academic Block (MAB) Portico', delayFactor: 1.4 },
  { name: 'Sir CV Raman Lab Lobby entrance', delayFactor: 1.5 },
  { name: 'Campus Central Library Back Gate drop-box', delayFactor: 1.0 }
];
