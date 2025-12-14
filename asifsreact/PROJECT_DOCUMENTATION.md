# **FreshMart - React E-commerce Grocery Application**

## **Overview**
A complete, single-page e-commerce grocery delivery application called **FreshMart** using React and Vite. It's a modern, responsive web app that simulates an online grocery store with features like product browsing, cart management, user authentication, and order tracking.

---

## **Technology Stack**
- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **CSS3** - Styling with flexbox/grid
- **Font Awesome 6.0.0** - Icons
- **Material-UI** - UI components (installed but not actively used in current code)

---

## **Application Architecture**

### **Entry Point: main.jsx**
```javascript
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
- Renders the App component into the DOM
- Uses React 19's createRoot API
- Wrapped in StrictMode for development warnings

---

## **Core State Management (App.jsx)**

### **State Variables (useState hooks)**

1. **`currentPage`** - Tracks which page to display (home, products, cart, about, contact, etc.)
2. **`cartItems`** - Array of products added to cart with quantities
3. **`notification`** - Temporary notification messages
4. **`searchQuery`** - Search input value
5. **`selectedCategory`** - Active product category filter
6. **`showBill`** - Controls bill modal visibility
7. **`formErrors`** - Validation errors for contact form
8. **`user`** - Logged-in user data (name, email)
9. **`authErrors`** - Authentication form errors
10. **`showProfileDropdown`** - Profile menu visibility
11. **`orders`** - Array of completed orders

---

## **Key Functions & Their Usage**

### **1. showNotification(message)**
**Purpose:** Display temporary success/info messages  
**Used in:** Adding to cart, form submissions, login/logout  
**How it works:**
- Sets notification state with message
- Auto-clears after 3 seconds using setTimeout
- Displays in top-right corner with slide-in animation

### **2. addToCart(product)**
**Purpose:** Add product to cart or increase quantity  
**Used in:** Product cards on Home and Products pages  
**Logic:**
- Checks if product already exists in cart
- If exists: increases quantity by 1
- If new: adds product with quantity 1
- Shows notification confirming addition

### **3. removeFromCart(productId)**
**Purpose:** Decrease quantity or remove item from cart  
**Used in:** Cart page and product overlay  
**Logic:**
- If quantity is 1: removes item completely
- If quantity > 1: decreases by 1

### **4. getTotalItems()**
**Purpose:** Calculate total number of items in cart  
**Used in:** Cart badge, floating cart button, cart page header  
**Returns:** Sum of all item quantities using reduce()

### **5. getTotalPrice()**
**Purpose:** Calculate total cart value  
**Used in:** Cart summary, bill modal  
**Returns:** Sum of (price × quantity) for all items

### **6. validateForm(formData)**
**Purpose:** Validate contact form inputs  
**Used in:** Contact page form submission  
**Validates:**
- Name: 2-50 characters, letters only (regex: `/^[a-zA-Z\s]{2,50}$/`)
- Email: Valid email format (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- Phone: 10 digits starting with 6-9 (regex: `/^[6-9]\d{9}$/`)
- Subject: Must be selected
- Message: Minimum 10 characters

### **7. handleFormSubmit(e)**
**Purpose:** Process contact form submission  
**Used in:** Contact page  
**Flow:**
1. Prevents default form submission
2. Extracts form data
3. Validates using validateForm()
4. If valid: shows success notification and resets form
5. If invalid: displays error messages

### **8. handleLogin(e)**
**Purpose:** Process login form  
**Used in:** Login page  
**Flow:**
1. Validates name, email, password
2. Sets user state with credentials
3. Redirects to home page
4. Shows welcome notification

### **9. handleSignup(e)**
**Purpose:** Process signup form  
**Used in:** Signup page  
**Additional validation:** Checks if password matches confirmPassword

### **10. handleForgotPassword(e)**
**Purpose:** Simulate password reset  
**Used in:** Forgot Password page  
**Action:** Shows notification about reset link

### **11. handleLogout()**
**Purpose:** Clear user session  
**Used in:** Profile dropdown menu  
**Action:** Sets user to null and shows logout notification

### **12. filteredProducts**
**Purpose:** Filter products based on search and category  
**Used in:** Products page  
**Logic:**
- Filters by search query (case-insensitive name match)
- Filters by selected category (or shows all if 'all' selected)

---

## **Page Components**

### **HomePage()**
**Displays:**
- Hero section with call-to-action buttons
- Today's Special Offers (first 5 products)
- Top Categories (6 large category cards with images)
- Shop by Categories (5 category cards)
- Features section (4 feature cards)

### **ProductsPage()**
**Displays:**
- Category filter buttons
- Grid of all products (filtered by search/category)
- Product cards with add/remove controls
- Shows quantity controls if item is in cart

### **CartPage()**
**Displays:**
- Empty state if no items
- List of cart items with images, details, quantity controls
- Cart summary sidebar with:
  - Subtotal
  - Delivery fee (FREE)
  - Discount (10%)
  - Total amount
  - Checkout button

### **AboutPage()**
**Displays:**
- Company description
- Statistics (customers, cities, delivery time)
- Values section (4 value cards)

### **ContactPage()**
**Displays:**
- 4 contact info cards (phone, email, address, chat)
- Contact form with validation

### **TermsPage(), PrivacyPage(), RefundPage()**
**Display:** Policy content in sections

### **LoginPage(), SignupPage(), ForgotPasswordPage()**
**Display:** Authentication forms with validation

### **ProfilePage()**
**Displays:**
- User avatar
- User details (name, email, member since, total orders)

### **OrdersPage()**
**Displays:**
- Empty state if no orders
- List of completed orders with items and totals

---

## **Modal Components**

### **BillModal()**
**Purpose:** Show order summary before confirmation  
**Displays:**
- Order ID (generated from timestamp)
- Date and customer name
- List of items with quantities and prices
- Subtotal, delivery fee, tax (5%)
- Total amount
- Print and Confirm buttons

**Confirm Order Action:**
- Creates new order object
- Adds to orders array
- Clears cart
- Closes modal
- Shows success notification

---

## **Data Structures**

### **products** (32 items)
```javascript
{
  id: number,
  name: string,
  price: number,
  oldPrice: number,
  category: 'flour'|'rice'|'dal'|'oil'|'spices',
  image: string (Unsplash URL),
  discount: string,
  rating: number,
  inStock: boolean
}
```

### **categories** (6 items)
```javascript
{
  id: string,
  name: string,
  icon: emoji,
  count: number,
  color: string,
  bgImage: string
}
```

### **topCategories** (6 items)
```javascript
{
  id: string,
  name: string,
  icon: emoji,
  subtitle: string,
  bgImage: string,
  color: string
}
```

---

## **UI Features**

### **Header**
- Logo with user greeting (if logged in)
- Navigation links (Home, Products, About, Contact)
- Search bar
- Cart button with badge
- Login button or Profile dropdown

### **Offers Banner**
- Scrolling text animation with promotional messages

### **Floating Cart Button**
- Fixed position bottom-right
- Shows cart count badge
- Quick access to cart

### **Notification System**
- Slide-in animation from right
- Auto-dismiss after 3 seconds
- Green background with checkmark icon

### **Profile Dropdown**
- User info display
- My Profile link
- My Orders link
- Logout button

---

## **Styling Approach**

### **Responsive Design**
- Flexbox and CSS Grid for layouts
- Media queries for 3 breakpoints:
  - Desktop: > 1024px
  - Tablet: 768px - 1024px
  - Mobile: < 768px
  - Small mobile: < 480px

### **Color Scheme**
- Primary: #38a169 (green)
- Secondary: #2f855a (dark green)
- Error: #e53e3e (red)
- Background: #f7fafc (light gray)
- Text: #2d3748 (dark gray)

### **Animations**
- Hover effects on cards (translateY, scale)
- Scrolling banner text
- Notification slide-in
- Modal fade-in/scale
- Button hover effects

---

## **Form Validation**

### **Contact Form**
- Real-time validation on submit
- Error messages displayed below fields
- Red border on invalid fields
- Regex patterns for name, email, phone

### **Auth Forms**
- Required field validation
- Password match check (signup)
- Error state management

---

## **Navigation Flow**

1. **Home** → Browse categories → **Products**
2. **Products** → Add to cart → **Cart**
3. **Cart** → Checkout → **Bill Modal** → Confirm → **Orders**
4. **Login/Signup** → **Home** (with user session)
5. **Profile Dropdown** → **Profile** or **Orders**

---

## **Key React Patterns Used**

1. **Component Composition** - Multiple page components rendered conditionally
2. **State Management** - useState for all application state
3. **Event Handling** - onClick, onChange, onSubmit handlers
4. **Conditional Rendering** - Ternary operators for UI states
5. **List Rendering** - map() for products, categories, cart items
6. **Form Handling** - Controlled inputs with state
7. **Side Effects** - setTimeout for notifications

---

## **Build Configuration**

### **vite.config.js**
- Uses @vitejs/plugin-react for Fast Refresh
- Hot Module Replacement (HMR) enabled

### **package.json Scripts**
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run preview` - Preview production build

---

## **Installation & Setup**

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## **Project Structure**

```
asifsreact/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css          # Main application styles
│   ├── App.jsx          # Main application component
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # Project documentation
```

---

## **Features Summary**

✅ Product browsing with 32 items across 5 categories  
✅ Search functionality  
✅ Category filtering  
✅ Shopping cart with add/remove/quantity controls  
✅ User authentication (login/signup/logout)  
✅ Order management and history  
✅ Contact form with validation  
✅ Responsive design for all devices  
✅ Animated UI elements  
✅ Bill generation and order confirmation  
✅ Profile management  
✅ Policy pages (Terms, Privacy, Refund)  

---

## **Future Enhancements**

- Backend integration with REST API
- Payment gateway integration
- Real-time order tracking
- Product reviews and ratings
- Wishlist functionality
- Address management
- Coupon/promo code system
- Email notifications
- Admin dashboard

---

**Developed with ❤️ using React + Vite**
