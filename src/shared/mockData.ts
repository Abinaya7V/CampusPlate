import type {
  DeliveryBatch,
  Hostel,
  HostelService,
  Meal,
  MenuItem,
  Order,
  Restaurant,
  ServiceBooking,
  Skip,
  User,
  WalletTxn,
} from './types';

export const DEMO_USERS: Record<User['role'], User> = {
  student: {
    id: 'stu-priya',
    name: 'Priya',
    role: 'student',
    email: 'priya.214@kaverihostel.edu',
    hostelId: 'hostel-kaveri-b',
    roomNumber: '214',
    walletCredits: 120,
    allergies: ['dairy', 'peanut'],
    onboardingDone: true,
  },
  hostel_admin: {
    id: 'adm-lakshmi',
    name: 'Mrs. Lakshmi',
    role: 'hostel_admin',
    email: 'lakshmi.warden@kaverihostel.edu',
    hostelId: 'hostel-kaveri-b',
  },
  swiggy_partner: {
    id: 'swg-partner',
    name: 'Swiggy Partner',
    role: 'swiggy_partner',
    email: 'campus.batch@swiggy.in',
  },
};

export const HOSTEL: Hostel = {
  id: 'hostel-kaveri-b',
  name: 'Kaveri Hostel, Block B',
  warden: 'Mrs. Lakshmi',
  enrolledStudents: 50,
  cutoffs: {
    breakfast: '9:00 PM',
    lunch: '9:00 AM',
    dinner: '5:00 PM',
  },
  maxSkipsPerMonth: 8,
  creditPerSkip: 40,
  creditExpiryDays: 30,
};

export const TODAY_MEALS: Meal[] = [
  {
    id: 'meal-breakfast',
    type: 'breakfast',
    label: 'Breakfast',
    time: '7:30 AM',
    cutoff: '9:00 PM',
    menu: ['Idli', 'Sambar', 'Coconut Chutney'],
    status: 'eaten',
  },
  {
    id: 'meal-lunch',
    type: 'lunch',
    label: 'Lunch',
    time: '12:30 PM',
    cutoff: '9:00 AM',
    menu: ['Steamed Rice', 'Dal Tadka', 'Aloo Gobi'],
    status: 'eaten',
  },
  {
    id: 'meal-dinner',
    type: 'dinner',
    label: 'Dinner',
    time: '7:30 PM',
    cutoff: '5:00 PM',
    menu: ['Chapati', 'Bitter Gourd Curry', 'Rice'],
    status: 'upcoming',
  },
];

export const TONIGHT_BATCH: DeliveryBatch = {
  id: 'batch-tonight-7pm',
  hostelId: HOSTEL.id,
  deliveryTime: '7:00 PM',
  totalOrders: 10,
  restaurantCount: 3,
  riderCount: 1,
  pickupLocation: 'Hostel main gate',
  studentsSkipping: 10,
  cookForCount: 40,
};

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-spice-route',
    name: 'Spice Route Kitchen',
    rating: 4.3,
    cuisine: 'North & South Indian',
    prepTimeMins: 25,
  },
  {
    id: 'rest-home-plate',
    name: 'Home Plate Meals',
    rating: 4.4,
    cuisine: 'Homestyle Thalis',
    prepTimeMins: 20,
  },
  {
    id: 'rest-roll-junction',
    name: 'Roll Junction',
    rating: 4.1,
    cuisine: 'Rolls & Wraps',
    prepTimeMins: 15,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-veg-thali-spice',
    restaurantId: 'rest-spice-route',
    name: 'Veg Thali',
    price: 90,
    isVeg: true,
    description: 'Rice, chapati, dal, two sabzis, curd and pickle',
    allergens: ['dairy', 'gluten'],
  },
  {
    id: 'item-chicken-biryani',
    restaurantId: 'rest-spice-route',
    name: 'Chicken Biryani',
    price: 130,
    isVeg: false,
    description: 'Basmati rice slow-cooked with spiced chicken and raita',
    allergens: ['dairy'],
  },
  {
    id: 'item-masala-dosa',
    restaurantId: 'rest-spice-route',
    name: 'Masala Dosa',
    price: 70,
    isVeg: true,
    description: 'Crisp rice-lentil crepe with spiced potato and chutney',
    allergens: [],
  },
  {
    id: 'item-prawn-curry-rice',
    restaurantId: 'rest-spice-route',
    name: 'Coastal Prawn Curry & Rice',
    price: 150,
    isVeg: false,
    description: 'Steamed rice with coconut-spiced coastal prawn curry',
    allergens: ['seafood'],
  },
  {
    id: 'item-veg-thali',
    restaurantId: 'rest-home-plate',
    name: 'Veg Thali',
    price: 90,
    isVeg: true,
    description: 'Homestyle chapati, dal, seasonal sabzi, rice and curd',
    allergens: ['dairy', 'gluten'],
  },
  {
    id: 'item-dal-khichdi',
    restaurantId: 'rest-home-plate',
    name: 'Dal Khichdi Bowl',
    price: 75,
    isVeg: true,
    description: 'Comforting moong dal khichdi tempered with cumin',
    allergens: [],
  },
  {
    id: 'item-peanut-poha',
    restaurantId: 'rest-home-plate',
    name: 'Indori Peanut Poha',
    price: 60,
    isVeg: true,
    description: 'Flattened rice tossed with roasted peanuts, curry leaves and sev',
    allergens: ['peanut', 'gluten'],
  },
  {
    id: 'item-paneer-roll',
    restaurantId: 'rest-roll-junction',
    name: 'Paneer Roll',
    price: 80,
    isVeg: true,
    description: 'Grilled paneer cubes wrapped in paratha with mint mayo',
    allergens: ['dairy', 'gluten'],
  },
  {
    id: 'item-egg-roll',
    restaurantId: 'rest-roll-junction',
    name: 'Double Egg Roll',
    price: 70,
    isVeg: false,
    description: 'Flaky paratha layered with double egg omelette and onions',
    allergens: ['egg', 'gluten'],
  },
  {
    id: 'item-soy-noodle-roll',
    restaurantId: 'rest-roll-junction',
    name: 'Chilli Garlic Noodle Roll',
    price: 75,
    isVeg: true,
    description: 'Stir-fried noodles with soy sauce and crunchy veggies in a wrap',
    allergens: ['soy', 'gluten'],
  },
];

export const SAMPLE_ORDER: Order = {
  id: 'ord-1042',
  studentId: DEMO_USERS.student.id,
  restaurantId: 'rest-home-plate',
  restaurantName: 'Home Plate Meals',
  items: [
    {
      menuItemId: 'item-veg-thali',
      name: 'Veg Thali',
      quantity: 1,
      price: 90,
    },
  ],
  itemTotal: 90,
  studentDiscount: 14,
  deliveryMode: 'group',
  deliveryFee: 0,
  toPay: 76,
  status: 'placed',
  batchId: TONIGHT_BATCH.id,
};

export const EXPRESS_DELIVERY_FEE = 30;

export const HOSTEL_SERVICES: HostelService[] = [
  {
    id: 'svc-washing',
    name: 'Washing machine',
    credits: 30,
    description: 'One 45-minute wash cycle in Block B laundry room',
  },
  {
    id: 'svc-parlour',
    name: 'Parlour threading',
    credits: 40,
    description: 'Eyebrow and upper lip threading at hostel parlour',
  },
  {
    id: 'svc-vending',
    name: 'Vending juice',
    credits: 20,
    description: 'Fresh packaged juice from ground floor vending machine',
  },
  {
    id: 'svc-iron',
    name: 'Iron and ironing board',
    credits: 15,
    description: '30-minute steam iron access in Block B utility room',
  },
  {
    id: 'svc-study',
    name: 'Study room slot',
    credits: 10,
    description: '2-hour quiet desk reservation in the AC reading room',
  },
];

export const WALLET_LEDGER: WalletTxn[] = [
  {
    id: 'txn-1',
    studentId: DEMO_USERS.student.id,
    type: 'credit',
    amount: 40,
    description: 'Skipped Dinner (15 Dec)',
    date: '15 Dec 2026',
    expiresOn: '14 Jan 2027',
  },
  {
    id: 'txn-2',
    studentId: DEMO_USERS.student.id,
    type: 'credit',
    amount: 40,
    description: 'Skipped Dinner (16 Dec)',
    date: '16 Dec 2026',
    expiresOn: '15 Jan 2027',
  },
  {
    id: 'txn-3',
    studentId: DEMO_USERS.student.id,
    type: 'debit',
    amount: 30,
    description: 'Washing machine slot',
    date: '17 Dec 2026',
  },
  {
    id: 'txn-4',
    studentId: DEMO_USERS.student.id,
    type: 'credit',
    amount: 40,
    description: 'Skipped Lunch (17 Dec)',
    date: '17 Dec 2026',
    expiresOn: '16 Jan 2027',
  },
];

export const SAMPLE_SKIPS: Skip[] = [
  {
    id: 'skip-1',
    studentId: DEMO_USERS.student.id,
    mealId: 'meal-dinner',
    date: '16 Dec 2026',
    creditsEarned: 40,
  },
];

export const SAMPLE_BOOKINGS: ServiceBooking[] = [
  {
    id: 'book-1',
    studentId: DEMO_USERS.student.id,
    serviceId: 'svc-washing',
    serviceName: 'Washing machine',
    creditsSpent: 30,
    bookedAt: '17 Dec 2026, 4:00 PM',
    status: 'completed',
  },
];

export function getTodayMeals(): Meal[] {
  return TODAY_MEALS;
}

export function getRestaurants(): Restaurant[] {
  return RESTAURANTS;
}

export function getMenuByRestaurant(restaurantId: string): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.restaurantId === restaurantId);
}

export function getHostelServices(): HostelService[] {
  return HOSTEL_SERVICES;
}

export function getWalletLedger(): WalletTxn[] {
  return WALLET_LEDGER;
}
