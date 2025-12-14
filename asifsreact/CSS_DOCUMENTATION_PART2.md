# **FreshMart CSS Documentation - Part 2**

## **12. Product Components**

### **Products Grid**
```css
.products-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  width: 100%;
}
```
- `display: flex` - Flexbox layout
- `flex-wrap: wrap` - Wraps items to next line
- `gap: 1rem` - Space between items
- `justify-content: center` - Centers items

### **Product Card**
```css
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  width: 100%;
  max-width: 280px;
  min-width: 250px;
  flex: 1 1 280px;
}
```
- `overflow: hidden` - Clips content to rounded corners
- `transition: all 0.3s ease` - Smooth hover effects
- `flex: 1 1 280px` - Grow, shrink, base 280px
- `max-width: 280px` - Maximum card width
- `min-width: 250px` - Minimum card width

### **Product Card Hover**
```css
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}
```
- `transform: translateY(-4px)` - Lifts card up
- Increases shadow for depth

### **Product Badge**
```css
.product-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #e53e3e;
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  z-index: 2;
}
```
- `position: absolute` - Positioned over image
- `z-index: 2` - Above image

### **Out of Stock Badge**
```css
.out-of-stock-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #718096;
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  z-index: 2;
}
```
- Similar to product-badge but right-aligned

### **Product Image**
```css
.product-image {
  position: relative;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  transition: transform 0.3s ease;
}
```
- `object-fit: cover` - Fills area without distortion
- `transition: transform 0.3s ease` - Smooth zoom

### **Product Image Hover**
```css
.product-card:hover .product-image img {
  transform: scale(1.05);
}
```
- `transform: scale(1.05)` - Zooms image 5%

### **Product Overlay**
```css
.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  transition: all 0.3s ease;
}
```
- Covers entire image
- `background: rgba(0, 0, 0, 0.4)` - Semi-transparent black
- `opacity: 1` - Always visible (mobile-friendly)

### **Product Overlay Hover**
```css
.product-card:hover .product-overlay {
  background: rgba(0, 0, 0, 0.7);
}
```
- Darkens on hover

### **Product Info**
```css
.product-info {
  padding: 1rem;
}

.product-info h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #2d3748;
}
```

### **Product Rating**
```css
.product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.stars {
  display: flex;
  gap: 2px;
}

.stars i {
  font-size: 12px;
  color: #e2e8f0;
}

.stars i.active {
  color: #f6ad55;
}
```
- `gap: 2px` - Tight spacing between stars
- `.active` - Filled stars in orange

### **Product Price**
```css
.product-price {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.old-price {
  text-decoration: line-through;
  color: #a0aec0;
  font-size: 14px;
}

.new-price {
  color: #38a169;
  font-size: 18px;
  font-weight: 700;
}
```
- `text-decoration: line-through` - Strikethrough for old price

---

## **13. Category Components**

### **Categories Section**
```css
.categories-section {
  background: white;
  padding: 3rem 0;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
```

### **Category Card**
```css
.category-card {
  background: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  width: 100%;
  max-width: 280px;
  min-width: 220px;
  flex: 1 1 250px;
}
```

### **Category Card Hover**
```css
.category-card:hover {
  border-color: #38a169;
  background: #f0fff4;
  transform: translateY(-4px);
}
```
- Changes border and background color
- Lifts up

### **Category Icon**
```css
.category-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}
```

### **Category Arrow**
```css
.category-arrow {
  position: absolute;
  top: 1rem;
  right: 1rem;
  color: #a0aec0;
  transition: color 0.3s ease;
}

.category-card:hover .category-arrow {
  color: #38a169;
}
```
- Positioned in top-right corner
- Changes color on hover

---

## **14. Top Categories (Modern Design)**

### **Top Categories Grid**
```css
.top-categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2vw;
  margin-top: 2rem;
}
```
- `display: grid` - CSS Grid layout
- `repeat(auto-fit, minmax(300px, 1fr))` - Responsive columns (min 300px)
- `gap: 2vw` - Responsive gap

### **Top Category Card**
```css
.top-category-card {
  position: relative;
  height: 260px;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s ease;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.8);
}
```
- `height: 260px` - Fixed height
- `transition: all 0.4s ease` - Slower transition

### **Top Category Card Hover**
```css
.top-category-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}
```
- `transform: translateY(-12px) scale(1.02)` - Lifts and scales
- Larger shadow

### **Category Background**
```css
.category-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform 0.4s ease;
  filter: brightness(1.1) saturate(1.2);
}
```
- `filter: brightness(1.1) saturate(1.2)` - Enhances image

### **Category Background Hover**
```css
.top-category-card:hover .category-bg {
  transform: scale(1.15);
}
```
- Zooms background image

### **Category Overlay**
```css
.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(56, 161, 105, 0.3), rgba(0, 0, 0, 0.5));
}
```
- Gradient overlay for text readability

### **Category Content**
```css
.category-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  padding: 1.5rem;
  z-index: 2;
}
```
- `z-index: 2` - Above background and overlay

### **Category Icon Large**
```css
.category-icon-large {
  font-size: 3.5rem;
  margin-bottom: 0.8rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4));
  animation: bounce 2s infinite;
}
```
- `filter: drop-shadow(...)` - Shadow for icon
- `animation: bounce 2s infinite` - Continuous bounce

### **Bounce Animation**
```css
@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}
```
- Creates bouncing effect

### **Category CTA**
```css
.category-cta {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(255, 255, 255, 0.3);
  padding: 1.2rem 2rem;
  border-radius: 35px;
  backdrop-filter: blur(15px);
  border: 2px solid rgba(255, 255, 255, 0.5);
  transition: all 0.4s ease;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  min-width: 140px;
  justify-content: center;
}
```
- `backdrop-filter: blur(15px)` - Blurs background (glassmorphism)
- `background: rgba(255, 255, 255, 0.3)` - Semi-transparent white

### **Category CTA Hover**
```css
.top-category-card:hover .category-cta {
  background: rgba(255, 255, 255, 0.5);
  transform: scale(1.15);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.35);
}
```
- Scales and brightens

### **Category CTA Arrow**
```css
.category-cta i {
  font-size: 1.1rem;
  transition: transform 0.4s ease;
}

.top-category-card:hover .category-cta i {
  transform: translateX(8px);
}
```
- Arrow slides right on hover

---

## **15. Modern Category Cards**

### **Modern Category Card**
```css
.category-card.modern {
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.4s ease;
  cursor: pointer;
  border: 2px solid rgba(56, 161, 105, 0.1);
  position: relative;
}
```

### **Modern Category Card Hover**
```css
.category-card.modern:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 12px 30px rgba(56, 161, 105, 0.15);
  border-color: rgba(56, 161, 105, 0.3);
}
```

### **Category Image**
```css
.category-image {
  position: relative;
  height: 140px;
  overflow: hidden;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  filter: brightness(1.1) saturate(1.1);
}

.category-card.modern:hover .category-image img {
  transform: scale(1.15);
}
```

### **Category Icon Small**
```css
.category-icon-small {
  position: absolute;
  top: -25px;
  right: 1rem;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #38a169, #2f855a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 4px 15px rgba(56, 161, 105, 0.3);
  border: 3px solid white;
  transition: all 0.3s ease;
}
```
- `top: -25px` - Overlaps image and info sections
- `border: 3px solid white` - White border for separation

### **Category Icon Small Hover**
```css
.category-card.modern:hover .category-icon-small {
  transform: scale(1.1) rotate(10deg);
  box-shadow: 0 6px 20px rgba(56, 161, 105, 0.4);
}
```
- Scales and rotates slightly

---

## **16. Features Section**

### **Features Section**
```css
.features-section {
  background: linear-gradient(135deg, #f0fff4 0%, #c6f6d5 100%);
  padding: 3rem 0;
  border-radius: 12px;
}
```
- Light green gradient background

### **Feature Card**
```css
.feature-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  width: 100%;
  max-width: 250px;
  min-width: 200px;
  flex: 1 1 220px;
}

.feature-card:hover {
  transform: translateY(-4px);
}
```

### **Feature Icon**
```css
.feature-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #38a169, #2f855a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
  font-size: 24px;
}
```
- Circular icon with gradient background
- `margin: 0 auto 1rem` - Centers horizontally

---

## **17. Filter Buttons**

### **Category Filters**
```css
.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  overflow-x: auto;
  padding: 0.5rem 0;
}
```
- `overflow-x: auto` - Horizontal scroll on small screens

### **Filter Button**
```css
.filter-btn {
  background: white;
  border: 2px solid #38a169;
  border-radius: 25px;
  padding: 10px 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  white-space: nowrap;
  flex-shrink: 0;
  color: #38a169;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(56, 161, 105, 0.1);
}
```
- `border-radius: 25px` - Pill shape
- `flex-shrink: 0` - Prevents shrinking

### **Filter Button Hover**
```css
.filter-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(56, 161, 105, 0.2);
  background: #f0fff4;
}
```

### **Filter Button Active**
```css
.filter-btn.active {
  background: #38a169;
  color: white;
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(56, 161, 105, 0.3);
}
```
- Inverted colors
- Slightly larger

### **Filter Button Active State**
```css
.filter-btn:active {
  transform: scale(0.95);
  transition: transform 0.1s ease;
}
```
- Quick scale down on click

### **Filter Count**
```css
.filter-count {
  background: rgba(56, 161, 105, 0.1);
  color: #38a169;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.filter-btn.active .filter-count {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}
```
- Shows item count in category

---

