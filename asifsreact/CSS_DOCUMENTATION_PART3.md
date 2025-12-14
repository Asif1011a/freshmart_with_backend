# **FreshMart CSS Documentation - Part 3**

## **18. Cart Components**

### **Empty State**
```css
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
```

### **Empty Icon**
```css
.empty-icon {
  width: 80px;
  height: 80px;
  background: #f7fafc;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 32px;
  color: #a0aec0;
}
```
- Large circular icon container

### **Cart Container**
```css
.cart-container {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  flex-wrap: wrap;
}
```
- `align-items: flex-start` - Aligns items to top

### **Cart Items**
```css
.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 2;
  min-width: 300px;
}
```
- `flex: 2` - Takes 2/3 of space
- `flex-direction: column` - Stacks items vertically

### **Cart Item**
```css
.cart-item {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
```

### **Item Image**
```css
.item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```
- `flex-shrink: 0` - Maintains size

### **Item Details**
```css
.item-details {
  flex: 1;
  min-width: 150px;
}

.item-details h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: #2d3748;
}

.item-details p {
  color: #718096;
  font-size: 14px;
  margin-bottom: 0.25rem;
}
```
- `flex: 1` - Takes available space

### **Quantity Controls**
```css
.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f7fafc;
  border-radius: 8px;
  padding: 4px;
  flex-shrink: 0;
}
```

### **Quantity Button**
```css
.qty-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #38a169;
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.qty-btn:hover {
  background: #38a169;
  color: white;
}
```
- Square buttons with hover effect

### **Quantity Display**
```css
.quantity {
  font-weight: 600;
  min-width: 24px;
  text-align: center;
  color: #2d3748;
}
```

### **Item Total**
```css
.item-total {
  font-weight: 700;
  color: #38a169;
  font-size: 1.1rem;
  flex-shrink: 0;
}
```

---

## **19. Cart Summary**

### **Cart Summary Container**
```css
.cart-summary {
  position: sticky;
  top: 90px;
  height: fit-content;
  flex: 1;
  min-width: 280px;
}
```
- `position: sticky` - Sticks while scrolling
- `top: 90px` - Offset from top (below header)
- `height: fit-content` - Adjusts to content
- `flex: 1` - Takes 1/3 of space

### **Summary Card**
```css
.summary-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.summary-card h3 {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 8px;
}
```

### **Summary Row**
```css
.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  font-size: 14px;
}
```
- `justify-content: space-between` - Label left, value right

### **Summary Total Row**
```css
.summary-row.total {
  border-top: 1px solid #e2e8f0;
  padding-top: 0.75rem;
  margin-top: 1rem;
  font-weight: 700;
  font-size: 16px;
  color: #2d3748;
}
```
- Separated with border
- Larger and bold

### **Summary Divider**
```css
.summary-divider {
  height: 1px;
  background: #e2e8f0;
  margin: 1rem 0;
}
```

### **Price Indicators**
```css
.free {
  color: #38a169;
  font-weight: 600;
}

.discount {
  color: #e53e3e;
  font-weight: 600;
}
```

### **Delivery Info**
```css
.delivery-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 1rem;
  padding: 8px;
  background: #f0fff4;
  border-radius: 6px;
  color: #38a169;
  font-size: 14px;
  font-weight: 500;
}
```
- Light green background for emphasis

---

## **20. About & Contact Pages**

### **About Container**
```css
.about-container {
  width: 100%;
}

.about-hero {
  display: flex;
  gap: 2rem;
  align-items: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}
```

### **About Text**
```css
.about-text {
  flex: 1;
  min-width: 300px;
}

.about-text h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #2d3748;
}

.about-text p {
  color: #718096;
  line-height: 1.6;
  margin-bottom: 2rem;
}
```

### **Stats Grid**
```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}
```
- `repeat(auto-fit, minmax(120px, 1fr))` - Responsive grid

### **Stat Item**
```css
.stat-item {
  text-align: center;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 8px;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #38a169;
}

.stat-label {
  font-size: 14px;
  color: #718096;
}
```

### **About Image**
```css
.about-image {
  flex: 1;
  min-width: 300px;
}

.about-image img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}
```

### **Value Card**
```css
.value-card {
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

.value-card:hover {
  transform: translateY(-4px);
}
```

### **Value Icon**
```css
.value-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
  font-size: 24px;
}
```
- Purple gradient (different from feature icons)

---

## **21. Contact Page**

### **Contact Container**
```css
.contact-container {
  display: flex;
  gap: 2rem;
  width: 100%;
  flex-wrap: wrap;
}
```

### **Contact Info**
```css
.contact-info {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  flex: 1;
  min-width: 300px;
}
```

### **Contact Card**
```css
.contact-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  flex: 1 1 200px;
  min-width: 180px;
}

.contact-card:hover {
  transform: translateY(-4px);
}
```

### **Contact Icon**
```css
.contact-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #38a169, #2f855a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
  font-size: 20px;
}
```

### **Contact Form Container**
```css
.contact-form-container {
  flex: 1;
  min-width: 300px;
}

.contact-form {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
}
```

---

## **22. Form Styles**

### **Form Group**
```css
.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #2d3748;
  font-size: 14px;
}
```
- `display: block` - Label on separate line

### **Form Inputs**
```css
.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  outline: none;
  font-size: 14px;
  transition: border-color 0.2s;
  background: white;
  box-sizing: border-box;
}
```
- `box-sizing: border-box` - Includes padding in width
- `outline: none` - Removes default outline

### **Form Input Focus**
```css
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #38a169;
  outline: none;
}
```
- Green border on focus

### **Textarea**
```css
.form-group textarea {
  resize: vertical;
  min-height: 100px;
}
```
- `resize: vertical` - Only vertical resizing

### **Form Validation Errors**
```css
.form-group input.error,
.form-group select.error,
.form-group textarea.error {
  border-color: #e53e3e;
  background-color: #fed7d7;
}

.error-text {
  color: #e53e3e;
  font-size: 12px;
  margin-top: 4px;
  display: block;
}
```
- Red border and light red background for errors
- Error message below field

---

## **23. Footer**

### **Footer Container**
```css
.footer {
  background: #2d3748;
  color: white;
  padding: 3rem 0 1rem;
  margin-top: 4rem;
  width: 100%;
}
```
- Dark gray background

### **Footer Content**
```css
.footer-content {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-bottom: 2rem;
  justify-content: space-between;
}
```

### **Footer Section**
```css
.footer-section {
  flex: 1;
  min-width: 200px;
}

.footer-section h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #38a169;
}
```

### **Footer Logo**
```css
.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.5rem;
  font-weight: 700;
  color: #38a169;
  margin-bottom: 1rem;
}
```

### **Footer Links**
```css
.footer-section ul {
  list-style: none;
}

.footer-section ul li {
  margin-bottom: 0.5rem;
}

.footer-section a {
  color: #a0aec0;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s;
  font-size: 14px;
}

.footer-section a:hover {
  color: #38a169;
}
```
- Gray links that turn green on hover

### **Social Links**
```css
.social-links {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.social-links a {
  width: 36px;
  height: 36px;
  background: #4a5568;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: background 0.2s;
}

.social-links a:hover {
  background: #38a169;
}
```
- Square social icons

### **Footer Bottom**
```css
.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #4a5568;
  color: #a0aec0;
  font-size: 14px;
}
```

---

## **24. Bill Modal**

### **Modal Overlay**
```css
.bill-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 1002;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}
```
- `position: fixed` - Covers entire viewport
- `background: rgba(0, 0, 0, 0.8)` - Dark semi-transparent overlay
- `opacity: 0; visibility: hidden` - Hidden by default
- `z-index: 1002` - Above everything

### **Modal Show State**
```css
.bill-modal.show {
  opacity: 1;
  visibility: visible;
}
```

### **Modal Content**
```css
.bill-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  transform: scale(0.8);
  transition: transform 0.3s ease;
}
```
- `transform: scale(0.8)` - Starts smaller
- `overflow-y: auto` - Scrollable if content is tall

### **Modal Content Show State**
```css
.bill-modal.show .bill-content {
  transform: scale(1);
}
```
- Scales to full size

### **Bill Header**
```css
.bill-header {
  background: linear-gradient(135deg, #38a169, #2f855a);
  color: white;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 12px 12px 0 0;
}
```
- Green gradient header
- `border-radius: 12px 12px 0 0` - Rounded top corners only

### **Close Button**
```css
.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### **Bill Body**
```css
.bill-body {
  padding: 2rem;
}

.bill-info {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}
```

### **Bill Item**
```css
.bill-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f7fafc;
}
```

### **Bill Row**
```css
.bill-row {
  display: flex;
  justify-content: space-between;
  margin: 0.5rem 0;
}

.bill-row.total {
  font-weight: 700;
  font-size: 1.2rem;
  color: #38a169;
  border-top: 1px solid #e2e8f0;
  padding-top: 0.5rem;
  margin-top: 1rem;
}
```

### **Bill Actions**
```css
.bill-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
```

---

## **25. Policy Pages**

```css
.policy-content {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.policy-content section {
  margin-bottom: 2rem;
}

.policy-content h2 {
  color: #38a169;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1rem;
  border-bottom: 2px solid #f0fff4;
  padding-bottom: 0.5rem;
}

.policy-content p {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 1rem;
}
```
- Centered content with max width
- Green section headers with bottom border

---

