export type UserRole = 'student' | 'hostel_admin' | 'swiggy_partner';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  hostelId?: string;
  roomNumber?: string;
  walletCredits?: number;
}

export interface Hostel {
  id: string;
  name: string;
  warden: string;
  enrolledStudents: number;
  cutoffs: {
    breakfast: string;
    lunch: string;
    dinner: string;
  };
  maxSkipsPerMonth: number;
  creditPerSkip: number;
  creditExpiryDays: number;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner';
export type MealStatus = 'eaten' | 'upcoming' | 'skipped';

export interface Meal {
  id: string;
  type: MealType;
  label: string;
  time: string;
  cutoff: string;
  menu: string[];
  status: MealStatus;
}

export interface Skip {
  id: string;
  studentId: string;
  mealId: string;
  date: string;
  creditsEarned: number;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  cuisine: string;
  prepTimeMins: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  price: number;
  isVeg: boolean;
}

export interface Order {
  id: string;
  studentId: string;
  restaurantId: string;
  restaurantName: string;
  items: Array<{
    menuItemId: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  itemTotal: number;
  studentDiscount: number;
  deliveryMode: 'group' | 'express';
  deliveryFee: number;
  toPay: number;
  status: 'placed' | 'preparing' | 'out_for_delivery' | 'delivered';
  batchId?: string;
}

export interface DeliveryBatch {
  id: string;
  hostelId: string;
  deliveryTime: string;
  totalOrders: number;
  restaurantCount: number;
  riderCount: number;
  pickupLocation: string;
  studentsSkipping: number;
  cookForCount: number;
}

export interface WalletTxn {
  id: string;
  studentId: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
  expiresOn?: string;
}

export interface HostelService {
  id: string;
  name: string;
  credits: number;
  description: string;
}

export interface ServiceBooking {
  id: string;
  studentId: string;
  serviceId: string;
  serviceName: string;
  creditsSpent: number;
  bookedAt: string;
  status: 'confirmed' | 'completed';
}
