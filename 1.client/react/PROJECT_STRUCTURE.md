# AgriLink Frontend - Project Structure

## Overview
This project uses a **feature-based folder structure** to organize code by functionality. This approach scales well as the project grows and makes it easy to find related code.

## Folder Structure

### `/src/components/`
Reusable React components

- **`common/`** - Shared UI components used across features
  - Button.jsx
  - Header.jsx
  - Footer.jsx
  - Card.jsx
  - etc.

- **`layout/`** - Layout wrapper components
  - MainLayout.jsx
  - SidebarLayout.jsx
  - etc.

### `/src/pages/`
Page-level components (full page views)

- Home.jsx
- NotFound.jsx
- etc.

### `/src/features/`
Feature-specific code (each feature is self-contained)

- **`auth/`** - Authentication feature
  - components/
  - hooks/
  - services/
  - AuthContext.jsx
  - etc.

- **`products/`** - Product feature
  - components/
  - hooks/
  - services/
  - ProductContext.jsx
  - etc.

- **`marketplace/`** - Marketplace feature
  - components/
  - hooks/
  - services/
  - MarketplaceContext.jsx
  - etc.

### `/src/services/`
API calls and external service integrations

- api.js - Centralized API client
- authService.js
- productService.js
- etc.

### `/src/hooks/`
Custom React hooks (reusable logic)

- useAuth.js
- useFetch.js
- useLocalStorage.js
- etc.

### `/src/utils/`
Helper functions and utilities

- formatters.js - Format dates, prices, etc.
- validators.js - Input validation
- constants.js
- helpers.js
- etc.

### `/src/styles/`
Global styles

- index.css - Global styles
- variables.css - CSS variables/theme
- animations.css
- etc.

### `/src/constants/`
App-wide constants

- api.js - API endpoints
- config.js - Configuration
- messages.js - UI messages/labels
- etc.

### `/src/assets/`
Static files

- images/
- icons/
- fonts/
- etc.

## Best Practices

1. **Keep features self-contained** - Each feature folder should have its own components, hooks, and services
2. **Use common components** - Shared UI elements go in `/components/common/`
3. **Extract custom hooks** - Reusable logic goes in `/hooks/`
4. **Centralize API calls** - All API calls through `/services/`
5. **Use constants** - Avoid magic strings/numbers, put them in `/constants/`

## Example Import Patterns

```javascript
// ✅ Good - imports from feature
import { ProductCard } from '../features/products/components/ProductCard'
import { useProducts } from '../features/products/hooks/useProducts'

// ✅ Good - imports from common
import { Button } from '../components/common/Button'
import { MainLayout } from '../components/layout/MainLayout'

// ✅ Good - imports from services
import { fetchProducts } from '../services/productService'

// ✅ Good - imports from utils
import { formatPrice } from '../utils/formatters'

// ❌ Avoid - deeply nested imports
import { Component } from '../../../components/layout/something/else/Component'
```

## Next Steps

1. Move your existing components into appropriate folders
2. Create feature-specific folders as you build new features
3. Extract reusable logic into custom hooks
4. Centralize API calls in services
5. Use constants for configuration and labels

