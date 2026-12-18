import React, { createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import {
  DEMO_USERS,
  HOSTEL,
  SAMPLE_BOOKINGS,
  SAMPLE_ORDER,
  WALLET_LEDGER,
} from '../../shared/mockData';
import type { Allergen, Order, ServiceBooking, WalletTxn } from '../../shared/types';

export type DinnerSkipStatus = 'none' | 'confirmed' | 'ordered';

export interface CartItem {
  menuItemId: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  price: number;
  quantity: number;
}

export interface StudentState {
  skipStatus: DinnerSkipStatus;
  skipsThisMonth: number;
  walletCredits: number;
  allergies: Allergen[];
  onboardingDone: boolean;
  cart: CartItem[];
  orders: Order[];
  walletLedger: WalletTxn[];
  serviceBookings: ServiceBooking[];
}

export type StudentAction =
  | { type: 'CONFIRM_SKIP' }
  | { type: 'UNDO_SKIP' }
  | { type: 'MARK_ORDERED' }
  | { type: 'ADD_TO_CART'; item: CartItem }
  | { type: 'UPDATE_CART_QTY'; menuItemId: string; quantity: number }
  | { type: 'REPLACE_CART'; item: CartItem }
  | { type: 'REMOVE_FROM_CART'; menuItemId: string }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER'; order: Order }
  | { type: 'ADVANCE_ORDER_STATUS'; orderId: string }
  | { type: 'BOOK_SERVICE'; booking: ServiceBooking; txn: WalletTxn }
  | { type: 'CANCEL_BOOKING'; bookingId: string }
  | { type: 'SET_ALLERGIES'; allergies: Allergen[] }
  | { type: 'COMPLETE_ONBOARDING'; allergies: Allergen[] }
  | { type: 'START_ONBOARDING' }
  | { type: 'RESET_DEMO' };

const OLD_STORAGE_KEY = 'messmate_student_state_v1';
const STORAGE_KEY = 'campus_plate_student_state_v1';

/**
 * Demo clock anchor: "now" is 3:36:00 PM today, so 5:00:00 PM cutoff is 1h 24m (5040s) away.
 * We record the real timestamp when the module loads so the countdown ticks every second.
 */
export const DEMO_ANCHOR_REAL_MS = Date.now();
export const DEMO_INITIAL_REMAINING_SECONDS = 1 * 3600 + 24 * 60; // 1h 24m 00s

export function getDemoRemainingSeconds(nowMs: number = Date.now()): number {
  const elapsedSeconds = Math.max(0, Math.floor((nowMs - DEMO_ANCHOR_REAL_MS) / 1000));
  return Math.max(0, DEMO_INITIAL_REMAINING_SECONDS - elapsedSeconds);
}

export function formatCountdown(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s left`;
}

export function createInitialStudentState(): StudentState {
  return {
    skipStatus: 'none',
    skipsThisMonth: 3,
    walletCredits: DEMO_USERS.student.walletCredits ?? 120,
    allergies: DEMO_USERS.student.allergies ?? ['dairy', 'peanut'],
    onboardingDone: DEMO_USERS.student.onboardingDone ?? true,
    cart: [],
    orders: [SAMPLE_ORDER],
    walletLedger: WALLET_LEDGER,
    serviceBookings: SAMPLE_BOOKINGS,
  };
}

function loadStudentState(): StudentState {
  const defaults = createInitialStudentState();
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const oldRaw = localStorage.getItem(OLD_STORAGE_KEY);
      if (oldRaw) {
        localStorage.setItem(STORAGE_KEY, oldRaw);
        localStorage.removeItem(OLD_STORAGE_KEY);
        raw = oldRaw;
      }
    }
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    return {
      ...defaults,
      ...parsed,
      allergies: Array.isArray(parsed.allergies) ? parsed.allergies : defaults.allergies,
      onboardingDone:
        typeof parsed.onboardingDone === 'boolean'
          ? parsed.onboardingDone
          : defaults.onboardingDone,
    };
  } catch {
    return defaults;
  }
}

function studentReducer(state: StudentState, action: StudentAction): StudentState {
  switch (action.type) {
    case 'CONFIRM_SKIP': {
      if (state.skipStatus !== 'none' || state.skipsThisMonth >= HOSTEL.maxSkipsPerMonth) {
        return state;
      }
      return {
        ...state,
        skipStatus: 'confirmed',
        skipsThisMonth: state.skipsThisMonth + 1,
      };
    }
    case 'UNDO_SKIP': {
      if (state.skipStatus !== 'confirmed') {
        return state;
      }
      return {
        ...state,
        skipStatus: 'none',
        skipsThisMonth: Math.max(0, state.skipsThisMonth - 1),
      };
    }
    case 'MARK_ORDERED':
      return { ...state, skipStatus: 'ordered' };
    case 'ADD_TO_CART': {
      const existing = state.cart.find((i) => i.menuItemId === action.item.menuItemId);
      const nextCart = existing
        ? state.cart.map((i) =>
            i.menuItemId === action.item.menuItemId
              ? { ...i, quantity: i.quantity + action.item.quantity }
              : i,
          )
        : [...state.cart, action.item];
      return { ...state, cart: nextCart };
    }
    case 'UPDATE_CART_QTY': {
      if (action.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter((i) => i.menuItemId !== action.menuItemId),
        };
      }
      return {
        ...state,
        cart: state.cart.map((i) =>
          i.menuItemId === action.menuItemId ? { ...i, quantity: action.quantity } : i,
        ),
      };
    }
    case 'REPLACE_CART':
      return { ...state, cart: [action.item] };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((i) => i.menuItemId !== action.menuItemId),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'PLACE_ORDER': {
      const earnedCredit = state.skipStatus === 'confirmed';
      const creditTxn: WalletTxn | null = earnedCredit
        ? {
            id: `txn-${Date.now()}`,
            studentId: action.order.studentId,
            type: 'credit',
            amount: HOSTEL.creditPerSkip,
            description: 'Skipped dinner',
            date: '18 Dec 2026',
            expiresOn: '17 Jan 2027',
          }
        : null;
      return {
        ...state,
        orders: [action.order, ...state.orders],
        cart: [],
        skipStatus: earnedCredit ? 'ordered' : state.skipStatus,
        walletCredits: earnedCredit
          ? state.walletCredits + HOSTEL.creditPerSkip
          : state.walletCredits,
        walletLedger: creditTxn ? [creditTxn, ...state.walletLedger] : state.walletLedger,
      };
    }
    case 'ADVANCE_ORDER_STATUS': {
      const NEXT: Record<Order['status'], Order['status']> = {
        placed: 'preparing',
        preparing: 'out_for_delivery',
        out_for_delivery: 'delivered',
        delivered: 'delivered',
      };
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.orderId ? { ...o, status: NEXT[o.status] } : o,
        ),
      };
    }
    case 'BOOK_SERVICE':
      return {
        ...state,
        walletCredits: Math.max(0, state.walletCredits - action.booking.creditsSpent),
        serviceBookings: [action.booking, ...state.serviceBookings],
        walletLedger: [action.txn, ...state.walletLedger],
      };
    case 'CANCEL_BOOKING': {
      const target = state.serviceBookings.find((b) => b.id === action.bookingId);
      if (!target || target.status !== 'confirmed') return state;
      const refundTxn: WalletTxn = {
        id: `txn-${Date.now()}`,
        studentId: target.studentId,
        type: 'credit',
        amount: target.creditsSpent,
        description: 'Booking cancelled',
        date: '18 Dec 2026',
      };
      return {
        ...state,
        walletCredits: state.walletCredits + target.creditsSpent,
        serviceBookings: state.serviceBookings.filter((b) => b.id !== action.bookingId),
        walletLedger: [refundTxn, ...state.walletLedger],
      };
    }
    case 'SET_ALLERGIES':
      return { ...state, allergies: action.allergies };
    case 'COMPLETE_ONBOARDING':
      return { ...state, allergies: action.allergies, onboardingDone: true };
    case 'START_ONBOARDING':
      return { ...state, onboardingDone: false };
    case 'RESET_DEMO':
      return createInitialStudentState();
    default:
      return state;
  }
}

interface StudentContextValue {
  state: StudentState;
  dispatch: React.Dispatch<StudentAction>;
  confirmSkip: () => void;
  undoSkip: () => void;
  setAllergies: (allergies: Allergen[]) => void;
  completeOnboarding: (allergies: Allergen[]) => void;
  startOnboarding: () => void;
  resetDemo: () => void;
}

const StudentContext = createContext<StudentContextValue | undefined>(undefined);

export const StudentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(studentReducer, undefined, loadStudentState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const confirmSkip = useCallback(() => dispatch({ type: 'CONFIRM_SKIP' }), []);
  const undoSkip = useCallback(() => dispatch({ type: 'UNDO_SKIP' }), []);
  const setAllergies = useCallback(
    (allergies: Allergen[]) => dispatch({ type: 'SET_ALLERGIES', allergies }),
    [],
  );
  const completeOnboarding = useCallback(
    (allergies: Allergen[]) => dispatch({ type: 'COMPLETE_ONBOARDING', allergies }),
    [],
  );
  const startOnboarding = useCallback(() => dispatch({ type: 'START_ONBOARDING' }), []);
  const resetDemo = useCallback(() => dispatch({ type: 'RESET_DEMO' }), []);

  return (
    <StudentContext.Provider
      value={{
        state,
        dispatch,
        confirmSkip,
        undoSkip,
        setAllergies,
        completeOnboarding,
        startOnboarding,
        resetDemo,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export function useStudent(): StudentContextValue {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return ctx;
}
