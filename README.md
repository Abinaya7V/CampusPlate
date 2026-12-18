# Campus Plate (Swiggy 2.0 Hackathon Prototype)

Frontend-only, mock-data prototype for **Campus Plate**: hostel/PG students skip a mess meal before the 5:00 PM cutoff, order from Swiggy in a free 7:00 PM group delivery batch (one rider per hostel), and earn 40 wallet credits usable on hostel services.

## How to run

```bash
npm install
npm run dev
```

Production build & lint:

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
  pages/Login.tsx                # Demo role login (Student, Hostel Admin, Swiggy Partner)
  shared/
    auth/                        # AuthContext + RoleGuard
    ui/                          # Reusable UI components (Button, Card, Badge, Modal, Toast, etc.)
    mockData.ts                  # Shared demo data across all 3 portals
    types.ts                     # Shared TypeScript interfaces
  portals/
    student/                     # Student portal (Module 1–7)
    hostel/                      # Hostel Admin placeholder (teammate)
    swiggy/                      # Swiggy Partner placeholder (teammate)
```

## Demo script (happy path)

1. Open `/login` and click **Student (Priya)**.
2. On **Home** (`/student`), click **Skip dinner tonight** → **Confirm skip** in the modal.
3. Click **Pick your outside meal** to go to `/student/restaurants`.
4. Open **Spice Route Kitchen**, add **Veg Thali**, choose **Group delivery 7:00 PM (Free)**, and click **Place order** → **Pay**.
5. On **Orders** (`/student/orders`), see the new order and **40 credits added**; open **Demo controls** → **Demo: advance status** through to **Delivered**.
6. Open **Wallet** (`/student/wallet`) to see the `+40` ledger entry.
7. Open **Services** (`/student/services`) and book **Washing machine** (30 credits); watch the TopBar wallet chip update live.
8. Use **Reset demo** in the avatar dropdown to restore the initial state.

## Design tokens (`tailwind.config.ts`)

- `brand-orange`: `#FF5200` (primary buttons, active states, highlights)
- `brand-orange-d`: `#C2410C` (orange text on white, hover/pressed)
- `brand-tint`: `#FFF1E8` (soft orange backgrounds, selected cards, badges)
- `ink`: `#1B1E2B` (headings, dark surfaces, small text on orange)
- `slate`: `#595C6B` (secondary text)
- `canvas`: `#FFF8F3` (page background)
- `surface`: `#FFFFFF` (cards)
- `border`: `#F0E4DA` (dividers and outlines)
- `success`: `#1B8A4B`, `warning`: `#B45309`, `danger`: `#C62828`

## Reusing `src/shared`

Teammates building `src/portals/hostel` and `src/portals/swiggy` can import:
- UI primitives from `src/shared/ui` (`Button`, `Card`, `Badge`, `Input`, `Modal`, `ToastProvider`, `useToast`, `StatCard`, `DataTable`, `EmptyState`, `Skeleton`, `TopBar`, `Sidebar`, `WalletChip`).
- Typed constants and helpers from `src/shared/mockData.ts` and `src/shared/types.ts`.
- Auth state from `src/shared/auth/AuthContext.tsx` and `RoleGuard.tsx`.
