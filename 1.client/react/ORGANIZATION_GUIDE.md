# AgriLink Frontend - Organized Project Structure

## 📁 Final Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/              # Reusable UI components
│   │   │   └── Button.jsx       # Button component
│   │   └── layout/              # Layout wrapper components
│   │       ├── Navbar.jsx       # Navigation bar
│   │       └── Footer.jsx       # Footer component
│   │
│   ├── pages/                   # Organized by feature/purpose
│   │   ├── auth/               # Authentication pages
│   │   │   ├── Login.jsx       # Login form
│   │   │   └── Register.jsx    # Registration form
│   │   │
│   │   ├── public/             # Public/marketing pages
│   │   │   ├── Home.jsx        # Homepage
│   │   │   ├── AboutUs.jsx     # About page
│   │   │   ├── Services.jsx    # Services page
│   │   │   └── Contact.jsx     # Contact page
│   │   │
│   │   └── dashboard/          # User dashboard pages
│   │       ├── Dashboard.jsx   # Main dashboard
│   │       └── Marketplace.jsx # Marketplace page
│   │
│   ├── features/               # Feature-specific logic
│   │   ├── auth/              # Authentication feature
│   │   │   ├── components/    # Auth-specific components
│   │   │   ├── hooks/         # Auth hooks (useAuth, useLogin, etc.)
│   │   │   └── services/      # Auth API services
│   │   │
│   │   ├── marketplace/       # Marketplace feature
│   │   │   ├── components/    # Marketplace components (ProductCard, etc.)
│   │   │   ├── hooks/         # Marketplace hooks
│   │   │   └── services/      # Marketplace API services
│   │   │
│   │   └── products/          # Products feature
│   │       ├── components/    # Product components
│   │       ├── hooks/         # Product hooks
│   │       └── services/      # Product API services
│   │
│   ├── services/              # Global API services
│   │   └── api.js            # Centralized API client
│   │
│   ├── hooks/                 # Global custom hooks
│   │   └── (hooks go here)
│   │
│   ├── utils/                 # Utility functions
│   │   └── formatters.js     # Format functions
│   │
│   ├── constants/             # App configuration
│   │   └── config.js         # Config constants
│   │
│   ├── styles/                # Global styles
│   │   └── (global CSS files)
│   │
│   ├── assets/                # Static files
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # App entry point
│   └── index.css             # Global styles + Tailwind
│
├── public/                   # Static public files
├── index.html               # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite config
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
└── PROJECT_STRUCTURE.md    # Structure guide
```

## 🎯 Organization Principles

### 1. **Pages - Organized by Purpose**
- `pages/auth/` - Login, Register pages
- `pages/public/` - Public-facing pages (Home, About, Services, Contact)
- `pages/dashboard/` - User dashboard pages (Dashboard, Marketplace)

### 2. **Features - Feature-Based Organization**
Each feature folder contains:
- `components/` - Components specific to that feature
- `hooks/` - Custom hooks for that feature
- `services/` - API calls for that feature

Features:
- **auth/** - Authentication (login, registration, session management)
- **marketplace/** - Marketplace functionality (buying/selling)
- **products/** - Product management (listing, details)

### 3. **Global Folders**
- `components/common/` - Reusable UI components used across features
- `components/layout/` - Layout components (Navbar, Footer, Sidebar)
- `services/` - Global API service
- `hooks/` - Global custom hooks
- `utils/` - Shared utility functions
- `constants/` - App-wide configuration

## 📝 File Naming Conventions

```
✅ GOOD:
- Page components: PascalCase with "Page" suffix (e.g., HomePage.jsx)
- Components: PascalCase (e.g., Button.jsx, ProductCard.jsx)
- Hooks: camelCase with "use" prefix (e.g., useAuth.js, useProducts.js)
- Services: camelCase (e.g., authService.js, productService.js)
- Utils: camelCase (e.g., formatters.js, validators.js)

❌ AVOID:
- Mixing naming conventions in same folder
- Unclear abbreviations
- Generic names like "Helper" or "Util"
```

## 🔄 Import Patterns

### Public Page
```javascript
// pages/public/Home.jsx
import Navbar from "../../components/layout/Navbar";
import { Button } from "../../components/common/Button";
import { useProducts } from "../../features/products/hooks/useProducts";
```

### Feature Component
```javascript
// features/marketplace/components/ProductCard.jsx
import { formatPrice } from "../../../utils/formatters";
import { useProduct } from "../hooks/useProduct";
```

### Auth Feature
```javascript
// features/auth/hooks/useAuth.js
import { loginUser } from "../services/authService";

export function useAuth() {
  // Hook logic
}
```

## ✨ Best Practices

1. **Keep Features Self-Contained**
   - Each feature has its own components, hooks, and services
   - Features shouldn't depend on other features' internals

2. **Use Relative Imports**
   - Import from nearby files first
   - Use absolute imports from root only when necessary

3. **Organize by Feature, Not Type**
   - Don't create separate folders for "actions", "reducers"
   - Keep related code (components, hooks, services) together

4. **Reuse with Common Components**
   - Share UI components via `components/common/`
   - Keep feature-specific components in feature folders

5. **Centralize API Calls**
   - All API calls go in `services/` or feature-specific services
   - Never make API calls directly from components

6. **Extract Custom Logic**
   - Complex logic → custom hooks in `hooks/`
   - Utility functions → `utils/`

## 🚀 Next Steps

1. **Create Feature Services**
   - `features/auth/services/authService.js`
   - `features/marketplace/services/marketplaceService.js`
   - `features/products/services/productService.js`

2. **Create Feature Hooks**
   - `features/auth/hooks/useAuth.js`
   - `features/auth/hooks/useLogin.js`
   - `features/marketplace/hooks/useMarketplace.js`
   - `features/products/hooks/useProducts.js`

3. **Create Feature Components**
   - ProductCard, ProductList for products
   - ListingForm for marketplace
   - LoginForm, RegisterForm for auth

4. **Create Page Components**
   - Enhance pages with actual feature components
   - Move business logic to hooks

## 📊 File Organization Example

### Authentication Feature
```
features/auth/
├── components/
│   ├── LoginForm.jsx       # Login form component
│   ├── RegisterForm.jsx    # Register form component
│   └── AuthGuard.jsx       # Protected route component
├── hooks/
│   ├── useAuth.js         # Auth state hook
│   ├── useLogin.js        # Login logic hook
│   └── useRegister.js     # Register logic hook
└── services/
    └── authService.js     # Auth API calls
```

### Marketplace Feature
```
features/marketplace/
├── components/
│   ├── ProductCard.jsx    # Individual product card
│   ├── ProductList.jsx    # List of products
│   └── Filters.jsx        # Filter/search component
├── hooks/
│   ├── useMarketplace.js  # Marketplace state
│   └── useProducts.js     # Products data hook
└── services/
    └── marketplaceService.js  # Marketplace API calls
```

## 🔗 Related Documents
- `PROJECT_STRUCTURE.md` - Initial structure guide
- `TAILWIND_SETUP.md` - Tailwind CSS setup guide
