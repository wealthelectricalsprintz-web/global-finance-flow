# Crypto & Gift Card Exchange App Plan

## 1. Goal
Build a functional, high-end fintech application for exchanging cryptocurrencies and selling gift cards.

## 2. Technical Stack
- React 19, Vite, Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- Shadcn UI (components)
- Sonner (notifications)

## 3. UI/UX Strategy (Fintech/Crypto)
- **Palette**: Dark theme (Background: #0F172A, Primary: #F59E0B (Gold), Accent: #8B5CF6 (Purple))
- **Style**: Modern SaaS with Glassmorphism touches
- **Mobile-First**: Optimized for mobile trading/exchange
- **Accessibility**: High contrast, clear feedback

## 4. Components & Pages
- **Layout**:
  - `Navbar`: User profile, notifications, search.
  - `Sidebar`: Navigation links (Dashboard, Exchange, Wallet, History, Settings).
  - `BottomNav`: Quick access for mobile users.
- **Pages**:
  - `Dashboard`: Total balance, crypto price tracking, quick exchange buttons.
  - `Exchange`: 
    - Crypto-to-Crypto exchange.
    - Sell Gift Card (Amazon, iTunes, Steam, etc.) for Crypto or Fiat.
  - `Wallet`: Detailed balance breakdown, deposit/withdraw forms.
  - `TransactionHistory`: List of past trades with status badges.
- **Components**:
  - `StatCard`: Visualizing portfolio performance.
  - `ExchangeForm`: Dynamic form handling both crypto and gift cards.
  - `AssetList`: Listing available cryptos and gift card types.

## 5. Implementation Steps
1. **Setup**: Theme configuration in `index.css` and `App.tsx`.
2. **Layout**: Create responsive navigation and sidebar.
3. **Dashboard**: Build the main overview with mock data.
4. **Exchange Logic**: Implement the exchange flow for both crypto and gift cards.
5. **Wallet & History**: Build the asset management and history views.
6. **Refinement**: Add animations and polish the UX.
## 6. User Request Implementation
1. **App Name Update**: Set the application name to "Wizitant stocks".
    - Modify `src/App.tsx` to update the document title.
    - Update any visible app name in `src/components/layout/Navbar.tsx` (and other relevant layout components) if present.
