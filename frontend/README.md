# FashionStore Frontend

Modern React.js frontend for FashionStore e-commerce platform.

## Tech Stack

- **React 18** with TypeScript
- **Vite** - Fast build tool
- **TailwindCSS** - Utility-first CSS
- **shadcn/ui** - Beautiful UI components
- **React Router v6** - Client-side routing
- **Zustand** - State management
- **React Query** - Server state management
- **Axios** - HTTP client
- **Lucide React** - Icons

## Prerequisites

- Node.js 18+ and npm/yarn
- Backend API running on http://localhost:8080

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your API URL:
```
VITE_API_URL=http://localhost:8080/api
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at http://localhost:3000

## Build

Create production build:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   └── layout/      # Layout components (Header, Footer)
├── pages/           # Page components
├── services/        # API service layer
├── store/           # Zustand stores
├── types/           # TypeScript type definitions
├── lib/             # Utility functions
└── App.tsx          # Main app component
```

## Features

### User Features
- Authentication (Login/Register)
- Product browsing and search
- Shopping cart
- Wishlist
- Order management
- User profile
- Product reviews

### Admin Features
- Dashboard with analytics
- Product management
- Order management
- User management
- Coupon management
- Reports

## API Integration

All API calls are handled through service modules in `src/services/`:
- `authService.ts` - Authentication
- `productService.ts` - Products
- `cartService.ts` - Shopping cart
- `orderService.ts` - Orders
- `categoryService.ts` - Categories
- `reviewService.ts` - Reviews
- `wishlistService.ts` - Wishlist
- `addressService.ts` - Addresses
- `adminService.ts` - Admin operations

## State Management

- **Zustand** for global state (auth, cart)
- **React Query** for server state (API data)
- Local state with React hooks

## Styling

- **TailwindCSS** for utility classes
- **shadcn/ui** for pre-built components
- Custom CSS variables for theming

## Security

- JWT token authentication
- Protected routes
- Role-based access control
- XSS protection
- CSRF protection

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Private - All rights reserved
