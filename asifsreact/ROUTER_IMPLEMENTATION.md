# React Router Implementation Guide

## Changes Made

### 1. Installed React Router
```bash
npm install react-router-dom
```

### 2. Updated main.jsx
- Wrapped App with `<BrowserRouter>`

### 3. Created AppContext.jsx
- Moved all shared state to Context API
- All pages can access cart, user, products, etc.

### 4. Update App.jsx Structure

Replace the current App.jsx with router-based navigation:

```jsx
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './AppContext';
import './App.css';

// Import page components
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import OrdersPage from './pages/OrdersPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import RefundPage from './pages/RefundPage';

function AppContent() {
  const { notification, getTotalItems, user, showProfileDropdown, setShowProfileDropdown, setUser, showNotification, searchQuery, setSearchQuery } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    showNotification('Logged out successfully!');
    navigate('/');
  };

  return (
    <div className="app">
      {notification && (
        <div className={`notification ${notification ? 'show' : ''}`}>
          <i className="fas fa-check-circle"></i>
          {notification}
        </div>
      )}

      <div className="floating-cart" onClick={() => navigate('/cart')}>
        <i className="fas fa-shopping-cart"></i>
        {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
      </div>

      <header className="header">
        <div className="container">
          <div className="logo" onClick={() => navigate('/')}>
            <i className="fas fa-leaf"></i>
            <span>FreshMart</span>
            {user && <span className="user-greeting">Hi, {user.name}!</span>}
          </div>
          
          <nav className="nav">
            <Link to="/" className={window.location.pathname === '/' ? 'active' : ''}>
              <i className="fas fa-home"></i> Home
            </Link>
            <Link to="/products" className={window.location.pathname === '/products' ? 'active' : ''}>
              <i className="fas fa-shopping-bag"></i> Products
            </Link>
            <Link to="/about" className={window.location.pathname === '/about' ? 'active' : ''}>
              <i className="fas fa-info-circle"></i> About
            </Link>
            <Link to="/contact" className={window.location.pathname === '/contact' ? 'active' : ''}>
              <i className="fas fa-phone"></i> Contact
            </Link>
          </nav>

          <div className="header-actions">
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && navigate('/products')}
              />
              <button onClick={() => navigate('/products')}>
                <i className="fas fa-search"></i>
              </button>
            </div>
            <button className="cart-btn" onClick={() => navigate('/cart')}>
              <i className="fas fa-shopping-cart"></i>
              {getTotalItems() > 0 && <span className="cart-badge">{getTotalItems()}</span>}
            </button>
            {user ? (
              <div className="profile-dropdown">
                <button className="profile-btn" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
                  <i className="fas fa-user-circle"></i>
                  <span>{user.name}</span>
                  <i className="fas fa-chevron-down"></i>
                </button>
                {showProfileDropdown && (
                  <div className="dropdown-menu">
                    <div className="dropdown-header">
                      <i className="fas fa-user"></i>
                      <div>
                        <div className="user-name">{user.name}</div>
                        <div className="user-email">{user.email}</div>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item" onClick={() => { navigate('/profile'); setShowProfileDropdown(false); }}>
                      <i className="fas fa-user-edit"></i> My Profile
                    </button>
                    <button className="dropdown-item" onClick={() => { navigate('/orders'); setShowProfileDropdown(false); }}>
                      <i className="fas fa-shopping-bag"></i> My Orders
                    </button>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item logout" onClick={() => { handleLogout(); setShowProfileDropdown(false); }}>
                      <i className="fas fa-sign-out-alt"></i> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="btn btn-primary" onClick={() => navigate('/login')}>
                <i className="fas fa-user"></i> Login
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="offers-banner">
        <div className="offer-text">
          <i className="fas fa-fire"></i>
          <span>MEGA SALE: Up to 50% OFF | Free Delivery | 10-Minute Delivery Available | MEGA SALE: Up to 50% OFF | Free Delivery | 10-Minute Delivery Available | MEGA SALE: Up to 50% OFF | Free Delivery | 10-Minute Delivery Available</span>
        </div>
      </div>

      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/refund" element={<RefundPage />} />
        </Routes>
      </main>

      <footer className="footer">
        {/* Footer content - same as before but use Link instead of onClick */}
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <i className="fas fa-leaf"></i>
                <span>FreshMart</span>
              </div>
              <p>Your trusted partner for fresh groceries delivered in 10 minutes.</p>
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><Link to="/terms">Terms & Conditions</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/refund">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 FreshMart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
```

## Key Changes

### Before (State-based):
```jsx
const [currentPage, setCurrentPage] = useState('home');
setCurrentPage('products'); // Navigate
```

### After (Router-based):
```jsx
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/products'); // Navigate
```

### Links:
```jsx
// Before
<a onClick={() => setCurrentPage('products')}>Products</a>

// After
<Link to="/products">Products</Link>
```

## Benefits

1. **Browser History** - Back/forward buttons work
2. **Bookmarkable URLs** - Users can bookmark specific pages
3. **SEO Friendly** - Better for search engines
4. **Code Organization** - Separate files for each page
5. **Lazy Loading** - Can load pages on demand

## URL Structure

- `/` - Home
- `/products` - Products listing
- `/cart` - Shopping cart
- `/about` - About page
- `/contact` - Contact page
- `/login` - Login page
- `/signup` - Signup page
- `/profile` - User profile
- `/orders` - Order history
- `/terms` - Terms & Conditions
- `/privacy` - Privacy Policy
- `/refund` - Refund Policy

## Next Steps

1. Extract each page component (HomePage, ProductsPage, etc.) into separate files in `src/pages/`
2. Replace `setCurrentPage` calls with `navigate()` calls
3. Replace `<a onClick>` with `<Link to>`
4. Test all navigation flows

