export interface FoodItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  spicyLevel: 'none' | 'mild' | 'spicy' | 'extra';
  isVeg: boolean;
  isVegan?: boolean;
  isHalal?: boolean;
  isHealthy?: boolean;
  calories?: number;
  protein?: number;
  buy1get1?: boolean;
  comboOffer?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  mealTime: ('breakfast' | 'lunch' | 'snacks' | 'dinner' | 'latenight')[];
  restaurantId: string;
  restaurantName: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  distance: number; // in km
  deliveryTime: number; // in minutes
  image: string;
  cuisines: string[];
  isPopular?: boolean;
  lat: number;
  lng: number;
  offers: {
    type: 'BOGO' | 'FLAT' | 'FREE_DELIVERY' | 'FREE_DRINK' | 'COMBO';
    title: string;
    description: string;
    code?: string;
  }[];
}

export interface CartItem {
  item: FoodItem;
  quantity: number;
  customInstructions?: string;
}

export interface User {
  isLoggedIn: boolean;
  name: string;
  email: string;
  hostel: string;
  block: string;
  floor: string;
  room: string;
  campusBuilding: string;
  walletBalance: number;
  isPremium: boolean;
  premiumExpiry?: string;
  language: string;
  loyaltyPoints: number;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot' | 'system';
  timestamp: string;
  suggestions?: string[];
  recommendedFoods?: FoodItem[];
}

export interface OrderProgressStep {
  label: string;
  description: string;
  status: 'upcoming' | 'current' | 'completed';
  time?: string;
}

export interface LiveOrder {
  id: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  discount: number;
  finalTotal: number;
  restaurant: Restaurant;
  steps: OrderProgressStep[];
  currentStepIndex: number;
  deliveryPartner: {
    name: string;
    phone: string;
    rating: number;
    avatar: string;
    vehicle: string;
  };
  otp: string;
  address: {
    hostel: string;
    block: string;
    floor: string;
    room: string;
    campusBuilding: string;
  };
  predictedDelayMinutes?: number;
  recommendedPickupPoint?: string;
}

export interface GroupMember {
  name: string;
  isYou: boolean;
  items: {
    itemName: string;
    price: number;
    qty: number;
  }[];
  paid: boolean;
}

export interface MealPlan {
  id: string;
  name: string;
  duration: 'weekly' | 'monthly';
  price: number;
  description: string;
  features: string[];
  mealsPerDay: number;
}
