# **FreshMart CSS Documentation - Part 4 (Final)**

## **26. Authentication Pages**

### **Auth Container**
```css
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
  padding: 2rem 0;
  background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%);
}
```
- `min-height: 70vh` - Takes most of viewport
- Light green to cyan gradient background
- Centers content both horizontally and vertically

### **Auth Card**
```css
.auth-card {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(56, 161, 105, 0.1);
  width: 100%;
  max-width: 450px;
  border: 2px solid rgba(56, 161, 105, 0.1);
  position: relative;
  overflow: hidden;
}
```
- `border-radius: 20px` - More rounded than other cards
- `max-width: 450px` - Comfortable form width
- `position: relative` - For pseudo-element positioning

### **Auth Card Top Border**
```css
.auth-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #38a169, #2f855a);
}
```
- `content: ''` - Required for pseudo-element
- Creates green gradient top border accent

### **Auth Header**
```css
.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-header i {
  font-size: 3rem;
  color: #38a169;
  margin-bottom: 1rem;
  display: block;
}

.auth-header h2 {
  color: #2d3748;
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
  font-weight: 700;
}

.auth-header p {
  color: #718096;
  font-size: 1rem;
}
```
- Large icon at top
- Centered text

### **Auth Form Group**
```css
.auth-card .form-group {
  margin-bottom: 1.5rem;
}

.auth-card .form-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 0.8rem;
  font-weight: 600;
  color: #2d3748;
}

.auth-card .form-group label i {
  color: #38a169;
  width: 16px;
}
```
- Labels with icons
- Fixed icon width for alignment

### **Auth Input**
```css
.auth-card input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: white;
  color: #2d3748;
  outline: none;
  box-sizing: border-box;
}
```
- `border: 2px solid` - Thicker border than regular forms
- `border-radius: 10px` - More rounded

### **Auth Input Focus**
```css
.auth-card input:focus {
  border-color: #38a169;
  background: white;
  box-shadow: 0 0 0 3px rgba(56, 161, 105, 0.1);
  outline: none;
}
```
- `box-shadow: 0 0 0 3px rgba(56, 161, 105, 0.1)` - Glow effect on focus

### **Auth Button**
```css
.auth-btn {
  padding: 14px 24px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 10px;
  margin-top: 1rem;
  transition: all 0.3s ease;
}

.auth-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(56, 161, 105, 0.3);
}
```
- Larger padding than regular buttons
- Lifts and adds shadow on hover

### **Auth Links**
```css
.auth-links {
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.auth-links a {
  color: #38a169;
  text-decoration: none;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  transition: color 0.2s;
}

.auth-links a:hover {
  color: #2f855a;
  text-decoration: underline;
}
```
- Links with icons
- Underline on hover

---

## **27. User Profile Components**

### **User Greeting**
```css
.user-greeting {
  color: #38a169;
  font-size: 14px;
  font-weight: 600;
  margin-left: 1rem;
  padding: 6px 12px;
  background: linear-gradient(135deg, #f0fff4, #e6fffa);
  border-radius: 15px;
  border: 1px solid rgba(56, 161, 105, 0.2);
}
```
- Pill-shaped greeting badge
- Light gradient background

### **Profile Dropdown**
```css
.profile-dropdown {
  position: relative;
}
```
- Container for dropdown positioning

### **Profile Button**
```css
.profile-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #38a169, #2f855a);
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(56, 161, 105, 0.3);
}

.profile-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(56, 161, 105, 0.4);
}
```
- Green gradient button
- Pill shape with rounded corners

### **Dropdown Menu**
```css
.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  border: 1px solid #e2e8f0;
  min-width: 220px;
  z-index: 1000;
  margin-top: 8px;
  overflow: hidden;
}
```
- `position: absolute` - Positioned relative to parent
- `top: 100%` - Below button
- `right: 0` - Aligned to right edge
- `margin-top: 8px` - Small gap from button
- `overflow: hidden` - Clips to rounded corners

### **Dropdown Header**
```css
.dropdown-header {
  padding: 1rem;
  background: linear-gradient(135deg, #f0fff4, #e6fffa);
  display: flex;
  align-items: center;
  gap: 12px;
}

.dropdown-header i {
  font-size: 24px;
  color: #38a169;
}

.user-name {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}

.user-email {
  font-size: 12px;
  color: #718096;
}
```
- Light gradient background
- User info with icon

### **Dropdown Divider**
```css
.dropdown-divider {
  height: 1px;
  background: #e2e8f0;
  margin: 0;
}
```
- Thin separator line

### **Dropdown Item**
```css
.dropdown-item {
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #4a5568;
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background: #f7fafc;
  color: #2d3748;
}
```
- Full width clickable area
- Icon and text aligned

### **Dropdown Logout Item**
```css
.dropdown-item.logout {
  color: #e53e3e;
}

.dropdown-item.logout:hover {
  background: #fed7d7;
  color: #c53030;
}
```
- Red color for logout
- Light red background on hover

---

## **28. Profile Page**

### **Profile Container**
```css
.profile-container {
  max-width: 600px;
  margin: 0 auto;
}
```
- Centered with max width

### **Profile Card**
```css
.profile-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}
```

### **Profile Header**
```css
.profile-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #f0fff4;
}
```
- Horizontal layout with gap
- Bottom border separator

### **Profile Avatar**
```css
.profile-avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #38a169, #2f855a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2.5rem;
}
```
- Large circular avatar
- Green gradient background

### **Profile Info**
```css
.profile-info h2 {
  color: #2d3748;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.profile-info p {
  color: #718096;
  font-size: 1rem;
}
```

### **Profile Details**
```css
.profile-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
```
- Vertical stack with spacing

### **Detail Item**
```css
.detail-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 10px;
  border-left: 4px solid #38a169;
}
```
- `border-left: 4px solid #38a169` - Green accent border

### **Detail Item Icon**
```css
.detail-item i {
  color: #38a169;
  font-size: 1.2rem;
  width: 20px;
}
```
- Fixed width for alignment

### **Detail Item Content**
```css
.detail-item label {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
  margin-bottom: 0.25rem;
  display: block;
}

.detail-item span {
  color: #4a5568;
  font-size: 16px;
}
```

---

## **29. Orders Page**

### **Orders Container**
```css
.orders-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
```

### **Order Card**
```css
.order-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}
```

### **Order Header**
```css
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f0fff4;
}

.order-info h3 {
  color: #2d3748;
  font-size: 1.2rem;
  margin-bottom: 0.25rem;
}

.order-info p {
  color: #718096;
  font-size: 14px;
}
```

### **Status Badge**
```css
.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.confirmed {
  background: #c6f6d5;
  color: #2f855a;
}
```
- Pill-shaped badge
- Light green background for confirmed status

### **Order Items**
```css
.order-items {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 1rem;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem;
  background: #f7fafc;
  border-radius: 8px;
}

.order-item img {
  width: 50px;
  height: 50px;
  border-radius: 6px;
  object-fit: cover;
}
```

### **Order Item Info**
```css
.order-item .item-info {
  flex: 1;
}

.order-item h4 {
  color: #2d3748;
  font-size: 14px;
  margin-bottom: 0.25rem;
}

.order-item p {
  color: #718096;
  font-size: 12px;
}

.order-item .item-price {
  color: #38a169;
  font-weight: 600;
  font-size: 14px;
}
```

### **Order Total**
```css
.order-total {
  text-align: right;
  color: #38a169;
  font-size: 1.1rem;
  padding-top: 1rem;
  border-top: 1px solid #f0fff4;
}
```

---

## **30. Product Overlay Quantity Controls**

```css
.product-overlay .quantity-controls {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  padding: 8px;
}

.product-overlay .qty-btn {
  background: #38a169;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
}

.product-overlay .qty-btn:hover {
  background: #2f855a;
}

.product-overlay .quantity {
  color: #2d3748;
  font-weight: 600;
  min-width: 30px;
  text-align: center;
}
```
- Semi-transparent white background
- Circular buttons
- Smaller than cart page controls

---

## **31. Responsive Design**

### **Desktop (> 1024px)**
```css
@media (max-width: 1024px) {
  .container {
    padding: 0 3vw;
  }
}
```
- Slightly less padding

### **Tablet (768px - 1024px)**
```css
@media (max-width: 768px) {
  .container {
    padding: 0 4vw;
  }

  .header .container {
    flex-direction: column;
    height: auto;
    padding: 1rem 4vw;
  }

  .nav {
    order: 3;
    width: 100%;
    justify-content: center;
  }

  .header-actions {
    order: 2;
    width: 100%;
    justify-content: space-between;
  }

  .search-bar {
    max-width: 200px;
  }
```
- Header stacks vertically
- Navigation reordered
- Narrower search bar

```css
  .product-card {
    flex: 1 1 calc(50% - 0.5rem);
    min-width: 200px;
  }

  .category-card {
    flex: 1 1 calc(50% - 0.5rem);
    min-width: 120px;
  }

  .feature-card,
  .value-card {
    flex: 1 1 calc(50% - 0.5rem);
    min-width: 180px;
  }
```
- 2 columns for cards

```css
  .cart-container {
    flex-direction: column;
  }

  .cart-items,
  .cart-summary {
    min-width: auto;
  }

  .cart-summary {
    position: static;
  }
```
- Cart stacks vertically
- Summary no longer sticky

```css
  .top-categories-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .categories-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
```
- Adjusted grid columns

### **Mobile (< 480px)**
```css
@media (max-width: 480px) {
  .container {
    padding: 0 5vw;
  }

  .product-card {
    flex: 1 1 100%;
    min-width: auto;
  }

  .category-card {
    flex: 1 1 calc(50% - 0.5rem);
    min-width: 100px;
  }

  .feature-card,
  .value-card,
  .contact-card {
    flex: 1 1 100%;
    min-width: auto;
  }
```
- Single column for most cards
- 2 columns for categories

```css
  .cart-item {
    flex-direction: column;
    text-align: center;
  }

  .floating-cart {
    bottom: 16px;
    right: 16px;
    width: 48px;
    height: 48px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .bill-content {
    width: 95%;
    margin: 1rem;
  }

  .bill-actions {
    flex-direction: column;
  }

  .bill-actions .btn {
    width: 100%;
  }
```
- Smaller floating cart
- 2-column stats
- Full-width modal buttons

```css
  .top-categories-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.8rem;
  }
```
- Single column for top categories
- 2 columns for regular categories

---

## **32. Key CSS Techniques Used**

### **Flexbox**
- Used for: Header, navigation, cards, forms
- Benefits: Easy alignment, responsive wrapping

### **CSS Grid**
- Used for: Category grids, stats grid
- Benefits: Responsive columns with auto-fit

### **Positioning**
- `fixed` - Floating cart, notification, modal
- `sticky` - Header, cart summary
- `absolute` - Badges, overlays, dropdowns
- `relative` - Parent containers

### **Transitions**
- Smooth hover effects
- Color changes
- Transform animations
- All with 0.2s - 0.4s duration

### **Transforms**
- `translateY()` - Lift effect on hover
- `translateX()` - Slide animations
- `scale()` - Zoom effects
- `rotate()` - Icon rotation

### **Box Shadows**
- Depth and elevation
- Hover state emphasis
- Multiple layers for modals

### **Gradients**
- `linear-gradient()` - Backgrounds, buttons
- Diagonal (135deg) for modern look
- Color overlays for images

### **Pseudo-elements**
- `::before` - Overlays, decorative elements
- `::after` - Could be used for additional effects

### **Filters**
- `brightness()` - Image enhancement
- `saturate()` - Color vibrancy
- `drop-shadow()` - Icon shadows
- `blur()` - Glassmorphism effect

### **Animations**
- `@keyframes` - Scroll, bounce
- `animation` property - Continuous effects
- `transition` - State changes

### **Responsive Units**
- `vw` - Viewport width (padding, gaps)
- `vh` - Viewport height (min-height)
- `rem` - Relative to root font size
- `%` - Percentage of parent
- `clamp()` - Responsive font sizes

### **Modern CSS Features**
- `gap` - Flexbox/Grid spacing
- `object-fit` - Image sizing
- `backdrop-filter` - Glassmorphism
- `clamp()` - Fluid typography
- CSS variables (could be added)

---

## **Summary**

The CSS is organized into:
- **Global styles** - Reset, typography
- **Layout** - Flexbox and Grid systems
- **Components** - Reusable card styles
- **Utilities** - Buttons, badges, dividers
- **Animations** - Hover effects, keyframes
- **Responsive** - Mobile-first approach

**Total Lines:** ~3000+ lines of CSS
**Approach:** Component-based, mobile-responsive, modern design patterns
**Performance:** Hardware-accelerated transforms, efficient selectors