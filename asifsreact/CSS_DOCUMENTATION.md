# **FreshMart CSS Documentation**

## **Table of Contents**
1. Global Styles
2. Layout Components
3. Header & Navigation
4. Hero Section
5. Buttons
6. Product Components
7. Category Components
8. Cart Components
9. Forms & Validation
10. Modals
11. Authentication Pages
12. Animations
13. Responsive Design

---

## **1. Global Styles**

### **Universal Reset**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```
- `margin: 0` - Removes default margins from all elements
- `padding: 0` - Removes default padding from all elements
- `box-sizing: border-box` - Width/height includes padding and border

### **Body Styles**
```css
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #2d3748;
  background: #f7fafc;
  overflow-x: hidden;
}
```
- `font-family` - System fonts for native look
- `line-height: 1.6` - Comfortable reading spacing
- `color: #2d3748` - Dark gray text
- `background: #f7fafc` - Light gray background
- `overflow-x: hidden` - Prevents horizontal scroll

---

## **2. Layout Components**

### **App Container**
```css
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100vw;
}
```
- `min-height: 100vh` - Full viewport height minimum
- `display: flex` - Flexbox layout
- `flex-direction: column` - Vertical stacking
- `max-width: 100vw` - Prevents overflow

### **Container**
```css
.container {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 4vw;
}
```
- `width: 100%` - Full width
- `margin: 0 auto` - Centers horizontally
- `padding: 0 4vw` - Responsive side padding (4% of viewport width)

---

## **3. Notification System**

### **Notification Base**
```css
.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #48bb78;
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
  transform: translateX(400px);
  transition: transform 0.3s ease;
  z-index: 1001;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}
```
- `position: fixed` - Stays in place during scroll
- `top: 20px; right: 20px` - Top-right corner
- `background: #48bb78` - Green success color
- `transform: translateX(400px)` - Hidden off-screen initially
- `transition: transform 0.3s ease` - Smooth slide animation
- `z-index: 1001` - Above other elements
- `gap: 8px` - Space between icon and text

### **Notification Show State**
```css
.notification.show {
  transform: translateX(0);
}
```
- `transform: translateX(0)` - Slides into view

---

## **4. Floating Cart Button**

```css
.floating-cart {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}
```
- `position: fixed` - Stays visible during scroll
- `bottom: 24px; right: 24px` - Bottom-right corner
- `border-radius: 50%` - Perfect circle
- `background: linear-gradient(135deg, #667eea, #764ba2)` - Purple gradient
- `box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4)` - Soft purple shadow
- `cursor: pointer` - Shows clickable

### **Floating Cart Hover**
```css
.floating-cart:hover {
  transform: translateY(-4px);
}
```
- `transform: translateY(-4px)` - Lifts up on hover

### **Cart Count Badge**
```css
.cart-count {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #e53e3e;
  color: white;
  border-radius: 50%;
  min-width: 20px;
  height: 20px;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  padding: 0 6px;
}
```
- `position: absolute` - Positioned relative to parent
- `top: -6px; right: -6px` - Overlaps parent edge
- `background: #e53e3e` - Red notification color
- `min-width: 20px` - Minimum size for single digit
- `padding: 0 6px` - Expands for double digits

---

## **5. Header Styles**

### **Header Container**
```css
.header {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
}
```
- `position: sticky` - Sticks to top when scrolling
- `top: 0` - Sticks at top edge
- `z-index: 100` - Above page content
- `box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1)` - Subtle shadow

### **Header Layout**
```css
.header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 4vw;
  height: 70px;
  flex-wrap: wrap;
  gap: 1rem;
}
```
- `display: flex` - Flexbox layout
- `align-items: center` - Vertical centering
- `justify-content: space-between` - Space between logo and actions
- `flex-wrap: wrap` - Wraps on small screens
- `gap: 1rem` - Space between wrapped items

### **Logo**
```css
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 24px;
  font-weight: 700;
  color: #38a169;
  flex-shrink: 0;
}
```
- `gap: 8px` - Space between icon and text
- `font-weight: 700` - Bold text
- `color: #38a169` - Brand green
- `flex-shrink: 0` - Prevents shrinking

### **Navigation**
```css
.nav {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
```
- `gap: 1rem` - Space between links
- `flex-wrap: wrap` - Wraps on small screens

### **Navigation Links**
```css
.nav a {
  text-decoration: none;
  color: #4a5568;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 6px;
  white-space: nowrap;
}
```
- `text-decoration: none` - Removes underline
- `transition: color 0.2s` - Smooth color change
- `gap: 6px` - Space between icon and text
- `white-space: nowrap` - Prevents text wrapping

### **Navigation Hover/Active**
```css
.nav a:hover,
.nav a.active {
  color: #38a169;
  background: #f0fff4;
}
```
- `color: #38a169` - Green text
- `background: #f0fff4` - Light green background

---

## **6. Search Bar**

```css
.search-bar {
  display: flex;
  align-items: center;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
  max-width: 250px;
  min-width: 150px;
}
```
- `overflow: hidden` - Clips child elements to rounded corners
- `max-width: 250px` - Maximum width
- `min-width: 150px` - Minimum width

### **Search Input**
```css
.search-bar input {
  padding: 10px 12px;
  border: none;
  outline: none;
  background: transparent;
  flex: 1;
  font-size: 14px;
  width: 100%;
}
```
- `border: none` - Removes default border
- `outline: none` - Removes focus outline
- `flex: 1` - Takes available space
- `background: transparent` - Inherits parent background

### **Search Button**
```css
.search-bar button {
  padding: 10px 12px;
  background: #38a169;
  color: white;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
}
```
- `flex-shrink: 0` - Maintains size

---

## **7. Cart Button**

```css
.cart-btn {
  position: relative;
  background: #38a169;
  color: white;
  border: none;
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  flex-shrink: 0;
}
```
- `position: relative` - For badge positioning

### **Cart Badge**
```css
.cart-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #e53e3e;
  color: white;
  border-radius: 50%;
  min-width: 18px;
  height: 18px;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}
```
- Similar to cart-count but smaller

---

## **8. Offers Banner**

```css
.offers-banner {
  background: linear-gradient(90deg, #2d5a3d 0%, #1a4d2e 100%);
  color: white;
  padding: 8px 0;
  font-weight: 500;
  font-size: 14px;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
}
```
- `background: linear-gradient(90deg, #2d5a3d 0%, #1a4d2e 100%)` - Dark green gradient
- `overflow: hidden` - Hides scrolling text overflow
- `white-space: nowrap` - Prevents text wrapping

### **Scrolling Text**
```css
.offer-text {
  display: inline-block;
  animation: scroll 20s linear infinite;
  padding-left: 100%;
}
```
- `display: inline-block` - Allows animation
- `animation: scroll 20s linear infinite` - Continuous scroll
- `padding-left: 100%` - Starts off-screen

### **Scroll Animation**
```css
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}
```
- Moves text from right to left continuously

---

## **9. Main Content**

```css
.main {
  flex: 1;
  width: 100%;
}
```
- `flex: 1` - Takes remaining space (pushes footer down)

```css
.page-content {
  padding: 2rem 0;
  width: 100%;
}
```
- `padding: 2rem 0` - Vertical spacing

### **Page Header**
```css
.page-header {
  text-align: center;
  margin-bottom: 3rem;
}
```

```css
.page-header h1 {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
```
- `font-size: clamp(1.8rem, 4vw, 2.5rem)` - Responsive font (min 1.8rem, preferred 4vw, max 2.5rem)

---

## **10. Hero Section**

```css
.hero {
  position: relative;
  background-image: url('...');
  background-size: cover;
  background-position: center;
  color: white;
  padding: 4rem 0;
  margin: -2rem 0 3rem 0;
  width: 100%;
  overflow: hidden;
}
```
- `position: relative` - For overlay positioning
- `background-size: cover` - Fills container
- `background-position: center` - Centers image
- `margin: -2rem 0 3rem 0` - Negative top margin pulls up

### **Hero Overlay**
```css
.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(56, 161, 105, 0.7);
  z-index: 1;
}
```
- `content: ''` - Required for pseudo-element
- `position: absolute` - Covers entire hero
- `background: rgba(56, 161, 105, 0.7)` - Semi-transparent green overlay
- `z-index: 1` - Above background, below content

### **Hero Content**
```css
.hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  width: 100%;
  flex-wrap: wrap;
  text-align: center;
}
```
- `z-index: 2` - Above overlay

### **Hero Text**
```css
.hero-text h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}
```
- `text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3)` - Shadow for readability

---

## **11. Buttons**

### **Base Button**
```css
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 14px;
  white-space: nowrap;
}
```
- `transition: all 0.2s` - Smooth property changes
- `display: inline-flex` - Inline with flex properties
- `white-space: nowrap` - Prevents text wrapping

### **Primary Button**
```css
.btn-primary {
  background: #38a169;
  color: white;
}

.btn-primary:hover {
  background: #2f855a;
  transform: translateY(-1px);
}
```
- `transform: translateY(-1px)` - Lifts slightly on hover

### **Secondary Button**
```css
.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #38a169;
}
```
- Inverts colors on hover

### **Button Modifiers**
```css
.btn-sm {
  padding: 8px 16px;
  font-size: 12px;
}

.btn-block {
  width: 100%;
  justify-content: center;
}
```
- `btn-sm` - Smaller button
- `btn-block` - Full width

---

