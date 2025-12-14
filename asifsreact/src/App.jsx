import React, { useState, useEffect } from 'react';
import './App.css';
import './AboutContact.css';
import './responsive.css';
import './AdminStyles.css';
import { authAPI, productsAPI, ordersAPI, adminAPI, getStoredUser } from './services/api';
import AdminDashboard from './components/AdminDashboard';
import AdminProducts from './components/AdminProducts';
import AdminOrders from './components/AdminOrders';
import AdminCustomers from './components/AdminCustomers';
import AdminProfile from './components/AdminProfile';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [notification, setNotification] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showBill, setShowBill] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [user, setUser] = useState(null);
  const [authErrors, setAuthErrors] = useState({});
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [orders, setOrders] = useState([]);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [otpStore, setOtpStore] = useState({});
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotEmail, setForgotEmail] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [forgotPasswordErrors, setForgotPasswordErrors] = useState({});

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  // Load products from backend
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await productsAPI.getAll();
        // Map MongoDB _id to id for frontend compatibility
        const mappedProducts = data.map(product => ({
          ...product,
          id: product._id || product.id
        }));
        setProducts(mappedProducts);
        console.log('Products loaded:', mappedProducts.length);
      } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to demo products if backend fails
        setProducts([
          { id: 1, name: 'Basmati Rice', price: 120, oldPrice: 150, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', rating: 4.5, discount: '20% OFF', inStock: true },
          { id: 2, name: 'Wheat Flour', price: 45, oldPrice: 55, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', rating: 4.2, discount: '18% OFF', inStock: true },
          { id: 3, name: 'Toor Dal', price: 85, oldPrice: 100, category: 'dal', image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=300&h=200&fit=crop', rating: 4.3, discount: '15% OFF', inStock: true },
          { id: 4, name: 'Sunflower Oil', price: 140, oldPrice: 160, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', rating: 4.1, discount: '12% OFF', inStock: true },
          { id: 5, name: 'Turmeric Powder', price: 35, oldPrice: 45, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', rating: 4.4, discount: '22% OFF', inStock: true }
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  // Load user orders when user changes
  useEffect(() => {
    const loadUserOrders = async () => {
      if (user && user.role !== 'admin') {
        try {
          const response = await ordersAPI.getUserOrders();
          setOrders(response.orders || []);
        } catch (error) {
          console.error('Error loading orders:', error);
        }
      }
    };
    loadUserOrders();
  }, [user]);



  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showMobileMenu && !event.target.closest('.nav') && !event.target.closest('.mobile-menu-btn')) {
        setShowMobileMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMobileMenu]);

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛒', count: products.length, color: '#667eea', bgImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=200&fit=crop' },
    { id: 'flour', name: 'Flours & Grains', icon: '🌾', count: products.filter(p => p.category === 'flour').length, color: '#f093fb', bgImage: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop' },
    { id: 'rice', name: 'Rice Varieties', icon: '🍚', count: products.filter(p => p.category === 'rice').length, color: '#4facfe', bgImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop' },
    { id: 'dal', name: 'Dals & Pulses', icon: '🫘', count: products.filter(p => p.category === 'dal').length, color: '#43e97b', bgImage: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=300&h=200&fit=crop' },
    { id: 'oil', name: 'Cooking Oils', icon: '🫒', count: products.filter(p => p.category === 'oil').length, color: '#fa709a', bgImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop' },
    { id: 'spices', name: 'Spices & Masalas', icon: '🌶️', count: products.filter(p => p.category === 'spices').length, color: '#ffecd2', bgImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop' }
  ];

  const topCategories = [
    { id: 'vegetables', name: 'Vegetables & Fruits', icon: '🥬', subtitle: 'Fresh & Organic', bgImage: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=400&h=250&fit=crop', color: '#38a169' },
    { id: 'dairy', name: 'Dairy & Breakfast', icon: '🥛', subtitle: 'Milk, Bread & More', bgImage: 'https://images.unsplash.com/photo-1628288501651-6f4b8b4d6e6c?w=400&h=250&fit=crop', color: '#3182ce' },
    { id: 'snacks', name: 'Snacks & Beverages', icon: '🍿', subtitle: 'Chips, Drinks & More', bgImage: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&h=250&fit=crop', color: '#d69e2e' },
    { id: 'personal', name: 'Personal Care', icon: '🧴', subtitle: 'Health & Beauty', bgImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop', color: '#805ad5' },
    { id: 'household', name: 'Household Items', icon: '🧽', subtitle: 'Cleaning & Kitchen', bgImage: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=250&fit=crop', color: '#e53e3e' },
    { id: 'baby', name: 'Baby Care', icon: '👶', subtitle: 'Diapers & Food', bgImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop', color: '#ed8936' }
  ];

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    showNotification(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    const existingItem = cartItems.find(item => item.id === productId);
    if (existingItem.quantity === 1) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      ));
    }
  };

  const getTotalItems = () => cartItems.reduce((total, item) => total + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const validateForm = (formData) => {
    const errors = {};
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!nameRegex.test(formData.name)) {
      errors.name = 'Name must be 2-50 characters, letters only';
    }
    if (!emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!phoneRegex.test(formData.phone)) {
      errors.phone = 'Phone must be 10 digits starting with 6-9';
    }
    if (!formData.subject) {
      errors.subject = 'Please select a subject';
    }
    if (formData.message.length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }

    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      subject: e.target.subject.value,
      message: e.target.message.value
    };

    const errors = validateForm(formData);
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      showNotification('Message sent successfully! We\'ll get back to you soon.');
      e.target.reset();
      setFormErrors({});
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = {
      email: e.target.email.value,
      password: e.target.password.value
    };
    
    const errors = {};
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.password) errors.password = 'Password is required';
    
    setAuthErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      try {
        const data = await authAPI.login(formData);
        setUser(data.user);
        
        if (data.user.role === 'admin') {
          setCurrentPage('admin-dashboard');
        } else {
          setCurrentPage('home');
        }
        
        showNotification(`Welcome back, ${data.user.name}!`);
        setAuthErrors({});
      } catch (error) {
        setAuthErrors({ general: error.message });
      }
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
      confirmPassword: e.target.confirmPassword.value
    };
    
    const errors = {};
    if (!formData.name) errors.name = 'Name is required';
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.password) errors.password = 'Password is required';
    if (formData.password.length < 6) errors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) errors.confirmPassword = 'Passwords do not match';
    
    setAuthErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      try {
        await authAPI.signup({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        showNotification('Account created successfully! Please login.');
        setCurrentPage('login');
        setAuthErrors({});
      } catch (error) {
        setAuthErrors({ email: error.message });
      }
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    setUser(null);
    setCurrentPage('home');
    showNotification('Logged out successfully!');
  };

  const handleForgotPasswordStep1 = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    
    if (!email) {
      setForgotPasswordErrors({ email: 'Email is required' });
      return;
    }
    
    try {
      await authAPI.forgotPassword(email);
      setForgotPasswordEmail(email);
      setForgotPasswordStep(2);
      showNotification('OTP sent to your email!');
      setForgotPasswordErrors({});
    } catch (error) {
      setForgotPasswordErrors({ email: error.message });
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length <= 1) {
      const newOtpValues = [...otpValues];
      newOtpValues[index] = value;
      setOtpValues(newOtpValues);
      
      // Auto focus next input
      if (value && index < 5) {
        const nextInput = document.querySelector(`input[name="otp-${index + 1}"]`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otp = otpValues.join('');
    
    if (otp.length !== 6) {
      setForgotPasswordErrors({ otp: 'Please enter complete OTP' });
      return;
    }
    
    try {
      await authAPI.verifyOtp(forgotPasswordEmail, otp);
      setForgotPasswordStep(3);
      showNotification('OTP verified successfully!');
      setForgotPasswordErrors({});
    } catch (error) {
      setForgotPasswordErrors({ otp: error.message });
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;
    
    const errors = {};
    if (!password) errors.password = 'Password is required';
    if (password.length < 6) errors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
    
    setForgotPasswordErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      try {
        await authAPI.resetPassword(forgotPasswordEmail, password);
        showNotification('Password reset successfully!');
        setCurrentPage('login');
        setForgotPasswordStep(1);
        setForgotPasswordEmail('');
        setOtpValues(['', '', '', '', '', '']);
        setForgotPasswordErrors({});
      } catch (error) {
        setForgotPasswordErrors({ password: error.message });
      }
    }
  };

  const handleResendOtp = async () => {
    try {
      await authAPI.forgotPassword(forgotPasswordEmail);
      showNotification('OTP resent successfully!');
      setOtpValues(['', '', '', '', '', '']);
    } catch (error) {
      showNotification('Failed to resend OTP');
    }
  };





  const HomePage = () => (
    <div className="page-content">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Fresh Groceries in 10 Minutes</h1>
              <p>Get your daily essentials delivered super fast to your doorstep</p>
              <div className="hero-buttons">
                <button className="btn btn-primary" onClick={() => setCurrentPage('products')}>
                  <i className="fas fa-shopping-bag"></i> Shop Now
                </button>
                <button className="btn btn-secondary" onClick={() => setCurrentPage('about')}>
                  <i className="fas fa-info-circle"></i> Learn More
                </button>
              </div>
            </div>
            <div className="hero-image">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop" alt="Fresh Groceries" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2><i className="fas fa-fire"></i> Today's Special Offers</h2>
            <p>Limited time deals on your favorite products</p>
          </div>
          <div className="products-grid">
          {products.slice(0, 5).map(product => (
            <div key={product.id} className="product-card">
              <div className="product-badge">{product.discount}</div>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-overlay">
                  <button className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
                    <i className="fas fa-plus"></i> Add
                  </button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'active' : ''}`}></i>
                    ))}
                  </div>
                  <span>({product.rating})</span>
                </div>
                <div className="product-price">
                  <span className="old-price">₹{product.oldPrice}</span>
                  <span className="new-price">₹{product.price}</span>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="section top-categories-section">
        <div className="container">
          <div className="section-header">
            <h2><i className="fas fa-fire"></i> Top Categories</h2>
            <p>Most popular categories this week</p>
          </div>
          <div className="top-categories-grid">
          {topCategories.map(category => (
            <div key={category.id} className="top-category-card">
              <div className="category-bg" style={{backgroundImage: `url(${category.bgImage})`}}></div>
              <div className="category-overlay"></div>
              <div className="category-content">
                <div className="category-icon-large">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.subtitle}</p>
                <div className="category-cta" onClick={() => {
                  setSelectedCategory('all');
                  setCurrentPage('products');
                }}>
                  <span>Shop Now</span>
                  <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <h2><i className="fas fa-th-large"></i> Shop by Categories</h2>
            <p>Browse through our wide range of product categories</p>
          </div>
          <div className="categories-grid">
          {categories.slice(1).map(category => (
            <div key={category.id} className="category-card modern" onClick={() => {
              setSelectedCategory(category.id);
              setCurrentPage('products');
            }}>
              <div className="category-image">
                <img src={category.bgImage} alt={category.name} />
                <div className="category-overlay-small"></div>
              </div>
              <div className="category-info">
                <div className="category-icon-small">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count} items</p>
                <div className="category-arrow">
                  <i className="fas fa-chevron-right"></i>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <h2><i className="fas fa-star"></i> Why Choose FreshMart?</h2>
            <p>We're committed to providing the best grocery shopping experience</p>
          </div>
          <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-shipping-fast"></i>
            </div>
            <h3>10-Minute Delivery</h3>
            <p>Lightning fast delivery to your doorstep in just 10 minutes</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-leaf"></i>
            </div>
            <h3>Farm Fresh Quality</h3>
            <p>Directly sourced from trusted farmers and suppliers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-tags"></i>
            </div>
            <h3>Best Prices</h3>
            <p>Guaranteed lowest prices with amazing daily deals</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3>Quality Assured</h3>
            <p>100% quality guarantee with easy returns</p>
          </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ProductsPage = () => {
    if (loading) {
      return (
        <div className="page-content">
          <div className="page-header">
            <h1><i className="fas fa-shopping-bag"></i> All Products</h1>
            <p>Loading products...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="page-content">
        <div className="page-header">
          <h1><i className="fas fa-shopping-bag"></i> All Products</h1>
          <p>Discover our wide range of fresh groceries and daily essentials</p>
        </div>

        <div className="container">
          <div className="filters-section">
            <div className="category-filters">
            {categories.map(category => (
              <button 
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="filter-icon">{category.icon}</span>
                <span className="filter-text">{category.name}</span>
                <span className="filter-count">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

          <div className="products-container">
            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-badge">{product.discount}</div>
                  {!product.inStock && <div className="out-of-stock-badge">Out of Stock</div>}
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <div className="product-overlay">
                    {cartItems.find(item => item.id === product.id) ? (
                      <div className="quantity-controls">
                        <button className="qty-btn" onClick={() => removeFromCart(product.id)}>
                          <i className="fas fa-minus"></i>
                        </button>
                        <span className="quantity">{cartItems.find(item => item.id === product.id)?.quantity || 0}</span>
                        <button className="qty-btn" onClick={() => addToCart(product)}>
                          <i className="fas fa-plus"></i>
                        </button>
                      </div>
                    ) : (
                      <button 
                        className="btn btn-primary btn-sm" 
                        onClick={() => addToCart(product)}
                        disabled={!product.inStock}
                      >
                        <i className="fas fa-plus"></i> {product.inStock ? 'Add' : 'Unavailable'}
                      </button>
                    )}
                    </div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <div className="product-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'active' : ''}`}></i>
                        ))}
                      </div>
                      <span>({product.rating})</span>
                    </div>
                    <div className="product-price">
                      <span className="old-price">₹{product.oldPrice}</span>
                      <span className="new-price">₹{product.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CartPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-shopping-cart"></i> Your Cart ({getTotalItems()} items)</h1>
        <p>Review your items and proceed to checkout</p>
      </div>

      <div className="container">
        {cartItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <i className="fas fa-shopping-cart"></i>
          </div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('products')}>
            <i className="fas fa-shopping-bag"></i> Start Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price} per unit</p>
                  <div className="item-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas fa-star ${i < Math.floor(item.rating) ? 'active' : ''}`}></i>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => removeFromCart(item.id)}>
                    <i className="fas fa-minus"></i>
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => addToCart(item)}>
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
                <div className="item-total">₹{item.price * item.quantity}</div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-card">
              <h3><i className="fas fa-receipt"></i> Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal ({getTotalItems()} items)</span>
                <span>₹{getTotalPrice()}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span className="free">FREE</span>
              </div>
              <div className="summary-row">
                <span>Discount</span>
                <span className="discount">-₹{Math.floor(getTotalPrice() * 0.1)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>₹{getTotalPrice() - Math.floor(getTotalPrice() * 0.1)}</span>
              </div>
              <button className="btn btn-primary btn-block" onClick={() => setShowBill(true)}>
                <i className="fas fa-credit-card"></i> Proceed to Checkout
              </button>
              <div className="delivery-info">
                <i className="fas fa-truck"></i>
                <span>Delivery in 10 minutes</span>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-info-circle"></i> About FreshMart</h1>
        <p>Your trusted partner for fresh groceries and daily essentials</p>
      </div>

      <div className="about-container">
        <div className="about-hero">
          <div className="about-text">
            <h2>Revolutionizing Grocery Shopping</h2>
            <p>FreshMart is India's leading instant grocery delivery service, committed to delivering fresh groceries and daily essentials to your doorstep in just 10 minutes. We partner with local stores and farmers to ensure you get the freshest products at the best prices.</p>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">10M+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Cities Served</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10</div>
                <div className="stat-label">Minutes Delivery</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Service Available</div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop" alt="About Us" />
          </div>
        </div>

        <div className="values-section">
          <h2><i className="fas fa-heart"></i> Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Speed & Efficiency</h3>
              <p>We believe your time is precious. That's why we deliver in just 10 minutes.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-seedling"></i>
              </div>
              <h3>Quality & Freshness</h3>
              <p>Every product is carefully selected to ensure maximum freshness and quality.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Trust & Reliability</h3>
              <p>Building lasting relationships with our customers through consistent service.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-globe"></i>
              </div>
              <h3>Sustainability</h3>
              <p>Committed to eco-friendly practices and supporting local communities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-phone"></i> Contact Us</h1>
        <p>Get in touch with us for any queries or support</p>
      </div>
      
      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-icon"><i className="fas fa-phone-alt"></i></div>
            <h3>Phone Support</h3>
            <p>+91 1800-123-4567</p>
            <span>Available 24/7</span>
          </div>
          <div className="contact-card">
            <div className="contact-icon"><i className="fas fa-envelope"></i></div>
            <h3>Email Support</h3>
            <p>support@freshmart.com</p>
            <span>Response within 2 hours</span>
          </div>
          <div className="contact-card">
            <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
            <h3>Head Office</h3>
            <p>123 Fresh Street, Mumbai, India</p>
            <span>Mon-Fri 9AM-6PM</span>
          </div>
          <div className="contact-card">
            <div className="contact-icon"><i className="fas fa-comments"></i></div>
            <h3>Live Chat</h3>
            <p>Chat with our support team</p>
            <span>Available 24/7</span>
          </div>
        </div>

        <div className="contact-form-container">
          <div className="contact-form">
            <h3><i className="fas fa-paper-plane"></i> Send us a Message</h3>
            <form onSubmit={handleFormSubmit}>
              <div className={`form-group ${formErrors.name ? 'error' : ''}`}>
                <label><i className="fas fa-user"></i> Full Name</label>
                <input type="text" name="name" placeholder="Enter your full name" />
                {formErrors.name && <span className="error-message">{formErrors.name}</span>}
              </div>
              <div className={`form-group ${formErrors.email ? 'error' : ''}`}>
                <label><i className="fas fa-envelope"></i> Email Address</label>
                <input type="email" name="email" placeholder="Enter your email" />
                {formErrors.email && <span className="error-message">{formErrors.email}</span>}
              </div>
              <div className={`form-group ${formErrors.phone ? 'error' : ''}`}>
                <label><i className="fas fa-phone"></i> Phone Number</label>
                <input type="tel" name="phone" placeholder="Enter your phone number" />
                {formErrors.phone && <span className="error-message">{formErrors.phone}</span>}
              </div>
              <div className={`form-group ${formErrors.subject ? 'error' : ''}`}>
                <label><i className="fas fa-tag"></i> Subject</label>
                <select name="subject">
                  <option value="">Select a subject</option>
                  <option value="order">Order Related</option>
                  <option value="delivery">Delivery Issue</option>
                  <option value="refund">Refund Request</option>
                  <option value="product">Product Quality</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
                {formErrors.subject && <span className="error-message">{formErrors.subject}</span>}
              </div>
              <div className={`form-group ${formErrors.message ? 'error' : ''}`}>
                <label><i className="fas fa-comment"></i> Message</label>
                <textarea name="message" rows="5" placeholder="Tell us how we can help you..."></textarea>
                {formErrors.message && <span className="error-message">{formErrors.message}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                <i className="fas fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="locations-section">
        <h2><i className="fas fa-map-marked-alt"></i> Our Locations</h2>
        <div className="locations-grid">
          <div className="location-card">
            <h4>Mumbai Head Office</h4>
            <p><i className="fas fa-map-marker-alt"></i> 123 Fresh Street, Andheri West, Mumbai - 400058</p>
            <p><i className="fas fa-phone"></i> +91 1800-123-4567</p>
            <p><i className="fas fa-clock"></i> Mon-Fri: 9AM-6PM</p>
          </div>
          <div className="location-card">
            <h4>Delhi Branch</h4>
            <p><i className="fas fa-map-marker-alt"></i> 456 Market Plaza, Connaught Place, Delhi - 110001</p>
            <p><i className="fas fa-phone"></i> +91 1800-123-4568</p>
            <p><i className="fas fa-clock"></i> Mon-Fri: 9AM-6PM</p>
          </div>
          <div className="location-card">
            <h4>Bangalore Office</h4>
            <p><i className="fas fa-map-marker-alt"></i> 789 Tech Park, Whitefield, Bangalore - 560066</p>
            <p><i className="fas fa-phone"></i> +91 1800-123-4569</p>
            <p><i className="fas fa-clock"></i> Mon-Fri: 9AM-6PM</p>
          </div>
        </div>
      </div>
    </div>
  );

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [profileTab, setProfileTab] = useState('profile');

  const ProfilePage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-user-circle"></i> My Account</h1>
        <p>Manage your profile and view your orders</p>
      </div>
      
      <div className="profile-tabs">
        <button 
          className={`profile-tab ${profileTab === 'profile' ? 'active' : ''}`}
          onClick={() => setProfileTab('profile')}
        >
          <i className="fas fa-user"></i> My Profile
        </button>
        <button 
          className={`profile-tab ${profileTab === 'orders' ? 'active' : ''}`}
          onClick={() => setProfileTab('orders')}
        >
          <i className="fas fa-shopping-bag"></i> My Orders
        </button>
      </div>

      {profileTab === 'profile' ? (
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <i className="fas fa-user-circle"></i>
              </div>
              <div className="profile-info">
                <h2>{user?.name || 'Guest User'}</h2>
                <p className="profile-email">{user?.email || 'No email provided'}</p>
                <span className="profile-role">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</span>
              </div>
            </div>
            
            <div className="profile-details">
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-user"></i> Full Name
                </div>
                <div className="detail-value">{user?.name || 'Not provided'}</div>
              </div>
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-envelope"></i> Email Address
                </div>
                <div className="detail-value">{user?.email || 'Not provided'}</div>
              </div>
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-shield-alt"></i> Account Type
                </div>
                <div className="detail-value">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</div>
              </div>
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-calendar"></i> Member Since
                </div>
                <div className="detail-value">January 2024</div>
              </div>
            </div>
            
            <div className="profile-stats">
              <div className="stat-item">
                <div className="stat-number">{orders.length}</div>
                <div className="stat-label">Total Orders</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">₹{orders.reduce((total, order) => total + (order.totalAmount || 0), 0)}</div>
                <div className="stat-label">Total Spent</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{user?.role === 'admin' ? 'Admin' : 'Gold'}</div>
                <div className="stat-label">Status</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="orders-container">
          {orders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <i className="fas fa-shopping-bag"></i>
              </div>
              <h3>No orders yet</h3>
              <p>Start shopping to see your orders here</p>
              <button className="btn btn-primary" onClick={() => setCurrentPage('products')}>
                <i className="fas fa-shopping-bag"></i> Start Shopping
              </button>
            </div>
          ) : (
            <div className="orders-grid">
              {orders.map(order => (
                <div key={order._id || order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-id">
                      <i className="fas fa-receipt"></i>
                      <span>#{order.orderId}</span>
                    </div>
                    <div className="order-status">
                      <span className={`status-badge ${order.status}`}>{order.status}</span>
                    </div>
                  </div>
                  
                  <div className="order-details">
                    <div className="order-date">
                      <i className="fas fa-calendar"></i>
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="order-items">
                      <i className="fas fa-box"></i>
                      <span>{order.items?.length || 0} items</span>
                    </div>
                  </div>
                  
                  <div className="order-total">
                    <span className="total-label">Total Amount</span>
                    <span className="total-amount">₹{order.totalAmount}</span>
                  </div>
                  
                  <div className="order-actions">
                    <button 
                      className="btn btn-sm btn-secondary"
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowOrderDetails(true);
                      }}
                    >
                      <i className="fas fa-eye"></i> View Details
                    </button>
                    {order.status === 'confirmed' && (
                      <button className="btn btn-sm btn-primary">
                        <i className="fas fa-truck"></i> Track Order
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  const OrdersPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-shopping-bag"></i> My Orders</h1>
        <p>Track your order history</p>
      </div>
      {orders.length === 0 ? (
        <div className="empty-state">
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here</p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('products')}>Start Shopping</button>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map(order => (
            <div key={order._id || order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.orderId}</h3>
                <span className="status-badge">{order.status}</span>
              </div>
              <div className="order-total">Total: ₹{order.totalAmount}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const TermsPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-file-contract"></i> Terms & Conditions</h1>
        <p>Please read these terms carefully before using our services</p>
      </div>
      <div className="legal-content">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>By using FreshMart services, you agree to be bound by these Terms and Conditions.</p>
        </section>
        <section>
          <h2>2. Service Description</h2>
          <p>FreshMart provides online grocery ordering and delivery services. We aim to deliver within 10 minutes but delivery times may vary based on location and availability.</p>
        </section>
        <section>
          <h2>3. User Responsibilities</h2>
          <p>Users must provide accurate information, maintain account security, and use services lawfully.</p>
        </section>
        <section>
          <h2>4. Payment Terms</h2>
          <p>All payments must be made at the time of order placement. We accept various payment methods including cards, UPI, and cash on delivery.</p>
        </section>
        <section>
          <h2>5. Cancellation Policy</h2>
          <p>Orders can be cancelled within 2 minutes of placement. After preparation begins, cancellation may not be possible.</p>
        </section>
      </div>
    </div>
  );

  const PrivacyPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-shield-alt"></i> Privacy Policy</h1>
        <p>Your privacy is important to us</p>
      </div>
      <div className="legal-content">
        <section>
          <h2>1. Information We Collect</h2>
          <p>We collect personal information including name, email, phone number, and delivery address to provide our services.</p>
        </section>
        <section>
          <h2>2. How We Use Your Information</h2>
          <p>Your information is used to process orders, communicate updates, improve services, and ensure secure transactions.</p>
        </section>
        <section>
          <h2>3. Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal information from unauthorized access.</p>
        </section>
        <section>
          <h2>4. Information Sharing</h2>
          <p>We do not sell or share your personal information with third parties except as necessary to fulfill orders.</p>
        </section>
        <section>
          <h2>5. Your Rights</h2>
          <p>You have the right to access, update, or delete your personal information at any time.</p>
        </section>
      </div>
    </div>
  );

  const RefundPage = () => (
    <div className="page-content">
      <div className="page-header">
        <h1><i className="fas fa-undo"></i> Refund Policy</h1>
        <p>Our commitment to customer satisfaction</p>
      </div>
      <div className="legal-content">
        <section>
          <h2>1. Refund Eligibility</h2>
          <p>Refunds are available for damaged, expired, or incorrect items delivered to you.</p>
        </section>
        <section>
          <h2>2. Refund Process</h2>
          <p>Contact our support team within 24 hours of delivery. Refunds are processed within 3-5 business days.</p>
        </section>
        <section>
          <h2>3. Non-Refundable Items</h2>
          <p>Perishable items that have been consumed or used cannot be refunded unless they were defective upon delivery.</p>
        </section>
        <section>
          <h2>4. Refund Methods</h2>
          <p>Refunds are processed to the original payment method. For cash payments, refunds are provided as wallet credits.</p>
        </section>
        <section>
          <h2>5. Quality Guarantee</h2>
          <p>We guarantee the quality of all products. If you're not satisfied, we'll make it right with a full refund or replacement.</p>
        </section>
      </div>
    </div>
  );

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage />;
      case 'products': return <ProductsPage />;
      case 'cart': return <CartPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      case 'terms': return <TermsPage />;
      case 'privacy': return <PrivacyPage />;
      case 'refund': return <RefundPage />;
      case 'profile': return <ProfilePage />;
      case 'orders': return <OrdersPage />;
      case 'admin-dashboard': return <AdminDashboard showNotification={showNotification} currentPage={currentPage} setCurrentPage={setCurrentPage} handleLogout={handleLogout} user={user} />;
      case 'admin-products': return <AdminProducts showNotification={showNotification} currentPage={currentPage} setCurrentPage={setCurrentPage} handleLogout={handleLogout} user={user} />;
      case 'admin-orders': return <AdminOrders showNotification={showNotification} currentPage={currentPage} setCurrentPage={setCurrentPage} handleLogout={handleLogout} user={user} />;
      case 'admin-customers': return <AdminCustomers showNotification={showNotification} currentPage={currentPage} setCurrentPage={setCurrentPage} handleLogout={handleLogout} user={user} />;
      case 'admin-profile': return <AdminProfile showNotification={showNotification} user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} handleLogout={handleLogout} />;
      case 'login': 
        return (
          <div className="auth-page">
            <div className="auth-split-container">
              <div className="auth-image-side">
                <div className="auth-image-content">
                  <div className="auth-brand">
                    <i className="fas fa-leaf"></i>
                    <h1>FreshMart</h1>
                  </div>
                  <h2>Welcome Back!</h2>
                  <p>Sign in to your account and continue enjoying fresh groceries delivered to your doorstep in just 10 minutes.</p>
                  <div className="auth-features">
                    <div className="auth-feature-item">
                      <i className="fas fa-shipping-fast"></i>
                      <h4>10-Min Delivery</h4>
                      <p>Lightning fast delivery</p>
                    </div>
                    <div className="auth-feature-item">
                      <i className="fas fa-leaf"></i>
                      <h4>Farm Fresh</h4>
                      <p>Quality guaranteed</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="auth-form-side">
                <div className="auth-form-container">
                  <div className="auth-header">
                    <i className="fas fa-sign-in-alt"></i>
                    <h2>Sign In</h2>
                    <p>Enter your credentials to access your account</p>
                  </div>
                  <form onSubmit={handleLogin}>
                    {authErrors.general && <div className="error-text" style={{marginBottom: '1rem', textAlign: 'center', color: '#e53e3e'}}>{authErrors.general}</div>}
                    <div className="form-group">
                      <label><i className="fas fa-envelope"></i> Email Address</label>
                      <input type="email" name="email" placeholder="Enter your email" className={authErrors.email ? 'error' : ''} />
                      {authErrors.email && <span className="error-text">{authErrors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label><i className="fas fa-lock"></i> Password</label>
                      <input type="password" name="password" placeholder="Enter your password" className={authErrors.password ? 'error' : ''} />
                      {authErrors.password && <span className="error-text">{authErrors.password}</span>}
                    </div>
                    <button type="submit" className="auth-btn">
                      <i className="fas fa-sign-in-alt"></i> Sign In to Account
                    </button>
                    <div className="auth-links">
                      <a href="#" onClick={() => setCurrentPage('forgot-password')}><i className="fas fa-key"></i> Forgot Password?</a>
                      <a href="#" onClick={() => setCurrentPage('signup')}><i className="fas fa-user-plus"></i> Don't have an account? Sign Up</a>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        );
      case 'signup':
        return (
          <div className="auth-page">
            <div className="auth-split-container">
              <div className="auth-image-side">
                <div className="auth-image-content">
                  <div className="auth-brand">
                    <i className="fas fa-leaf"></i>
                    <h1>FreshMart</h1>
                  </div>
                  <h2>Join Our Family!</h2>
                  <p>Create your account and start enjoying fresh groceries delivered to your doorstep in just 10 minutes.</p>
                  <div className="auth-features">
                    <div className="auth-feature-item">
                      <i className="fas fa-tags"></i>
                      <h4>Best Prices</h4>
                      <p>Guaranteed lowest prices</p>
                    </div>
                    <div className="auth-feature-item">
                      <i className="fas fa-shield-alt"></i>
                      <h4>Quality Assured</h4>
                      <p>100% quality guarantee</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="auth-form-side">
                <div className="auth-form-container">
                  <div className="auth-header">
                    <i className="fas fa-user-plus"></i>
                    <h2>Create Account</h2>
                    <p>Fill in your details to get started</p>
                  </div>
                  <form onSubmit={handleSignup}>
                    <div className="form-group">
                      <label><i className="fas fa-user"></i> Full Name</label>
                      <input type="text" name="name" placeholder="Enter your full name" className={authErrors.name ? 'error' : ''} />
                      {authErrors.name && <span className="error-text">{authErrors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label><i className="fas fa-envelope"></i> Email Address</label>
                      <input type="email" name="email" placeholder="Enter your email" className={authErrors.email ? 'error' : ''} />
                      {authErrors.email && <span className="error-text">{authErrors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label><i className="fas fa-lock"></i> Password</label>
                      <input type="password" name="password" placeholder="Create a password" className={authErrors.password ? 'error' : ''} />
                      {authErrors.password && <span className="error-text">{authErrors.password}</span>}
                    </div>
                    <div className="form-group">
                      <label><i className="fas fa-lock"></i> Confirm Password</label>
                      <input type="password" name="confirmPassword" placeholder="Confirm your password" className={authErrors.confirmPassword ? 'error' : ''} />
                      {authErrors.confirmPassword && <span className="error-text">{authErrors.confirmPassword}</span>}
                    </div>
                    <button type="submit" className="auth-btn">
                      <i className="fas fa-user-plus"></i> Create Account
                    </button>
                    <div className="auth-links">
                      <a href="#" onClick={() => setCurrentPage('login')}><i className="fas fa-sign-in-alt"></i> Already have an account? Login</a>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        );

      case 'forgot-password':
        return (
          <div className="forgot-password-page">
            <div className="forgot-password-split-container">
              <div className="forgot-password-image-side">
                <div className="forgot-password-image-content">
                  <div className="forgot-password-brand">
                    <i className="fas fa-leaf"></i>
                    <h1>FreshMart</h1>
                  </div>
                  <h2>Reset Your Password</h2>
                  <p>Don't worry! It happens to the best of us. Follow the steps to reset your password and get back to shopping.</p>
                </div>
              </div>
              <div className="forgot-password-form-side">
                <div className="forgot-password-form-container">
                  <div className="step-indicator">
                    <div className={`step ${forgotPasswordStep >= 1 ? 'active' : ''}`}>1</div>
                    <div className={`step ${forgotPasswordStep >= 2 ? 'active' : ''}`}>2</div>
                    <div className={`step ${forgotPasswordStep >= 3 ? 'active' : ''}`}>3</div>
                  </div>
                  
                  {forgotPasswordStep === 1 && (
                    <>
                      <div className="forgot-password-header">
                        <i className="fas fa-envelope"></i>
                        <h2>Enter Email</h2>
                        <p>Enter your email address to receive OTP</p>
                      </div>
                      <form onSubmit={handleForgotPasswordStep1}>
                        <div className="form-group">
                          <label><i className="fas fa-envelope"></i> Email Address</label>
                          <input type="email" name="email" placeholder="Enter your email" className={forgotPasswordErrors.email ? 'error' : ''} />
                          {forgotPasswordErrors.email && <span className="error-text">{forgotPasswordErrors.email}</span>}
                        </div>
                        <button type="submit" className="auth-btn">
                          <i className="fas fa-paper-plane"></i> Send OTP
                        </button>
                        <div className="auth-links">
                          <a href="#" onClick={() => setCurrentPage('login')}><i className="fas fa-arrow-left"></i> Back to Login</a>
                        </div>
                      </form>
                    </>
                  )}
                  
                  {forgotPasswordStep === 2 && (
                    <>
                      <div className="forgot-password-header">
                        <i className="fas fa-shield-alt"></i>
                        <h2>Verify OTP</h2>
                        <p>Enter the 6-digit code sent to {forgotPasswordEmail}</p>
                      </div>
                      <form onSubmit={handleVerifyOtp}>
                        <div className="otp-input">
                          {otpValues.map((value, index) => (
                            <input
                              key={index}
                              type="text"
                              name={`otp-${index}`}
                              value={value}
                              onChange={(e) => handleOtpChange(index, e.target.value)}
                              maxLength="1"
                              className={forgotPasswordErrors.otp ? 'error' : ''}
                            />
                          ))}
                        </div>
                        {forgotPasswordErrors.otp && <span className="error-text" style={{textAlign: 'center', display: 'block'}}>{forgotPasswordErrors.otp}</span>}
                        <button type="submit" className="auth-btn">
                          <i className="fas fa-check"></i> Verify OTP
                        </button>
                        <div className="auth-links">
                          <a href="#" onClick={() => setForgotPasswordStep(1)}><i className="fas fa-arrow-left"></i> Change Email</a>
                          <a href="#" onClick={handleResendOtp}><i className="fas fa-redo"></i> Resend OTP</a>
                        </div>
                      </form>
                    </>
                  )}
                  
                  {forgotPasswordStep === 3 && (
                    <>
                      <div className="forgot-password-header">
                        <i className="fas fa-lock"></i>
                        <h2>New Password</h2>
                        <p>Create a strong new password for your account</p>
                      </div>
                      <form onSubmit={handleResetPassword}>
                        <div className="form-group">
                          <label><i className="fas fa-lock"></i> New Password</label>
                          <input type="password" name="password" placeholder="Enter new password" className={forgotPasswordErrors.password ? 'error' : ''} />
                          {forgotPasswordErrors.password && <span className="error-text">{forgotPasswordErrors.password}</span>}
                        </div>
                        <div className="form-group">
                          <label><i className="fas fa-lock"></i> Confirm Password</label>
                          <input type="password" name="confirmPassword" placeholder="Confirm new password" className={forgotPasswordErrors.confirmPassword ? 'error' : ''} />
                          {forgotPasswordErrors.confirmPassword && <span className="error-text">{forgotPasswordErrors.confirmPassword}</span>}
                        </div>
                        <button type="submit" className="auth-btn">
                          <i className="fas fa-check"></i> Reset Password
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      default: 
        return (
          <div className="page-content">
            <h1>Welcome to FreshMart</h1>
            <p>Fresh groceries delivered in 10 minutes!</p>
          </div>
        );
    }
  };

  const hideAuthElements = currentPage === 'login' || currentPage === 'signup' || currentPage === 'forgot-password' || currentPage.startsWith('admin-');
  const isAdminPage = currentPage.startsWith('admin-');

  return (
    <div className="app">
      {notification && (
        <div className={`notification ${notification ? 'show' : ''}`}>
          <i className="fas fa-check-circle"></i>
          {notification}
        </div>
      )}

      {!hideAuthElements && (
        <header className="header">
          <div className="container">
            <div className="header-left">
              <div className="logo" onClick={() => setCurrentPage('home')}>
                <i className="fas fa-leaf"></i>
                <span>FreshMart</span>
              </div>
            </div>

            <div className="header-center">
              <nav className={`nav ${showMobileMenu ? 'nav-open' : ''}`}>
                <div className="mobile-search-section">
                  <div className="mobile-only search-bar">
                    <input 
                      type="text" 
                      placeholder="Search products..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          setCurrentPage('products');
                          setShowMobileMenu(false);
                        }
                      }}
                    />
                    <button onClick={() => {
                      setCurrentPage('products');
                      setShowMobileMenu(false);
                    }}>
                      <i className="fas fa-search"></i>
                    </button>
                  </div>
                </div>
                <a href="#" className={currentPage === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentPage('home'); setShowMobileMenu(false); }}>
                  <i className="fas fa-home"></i> Home
                </a>
                <a href="#" className={currentPage === 'products' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentPage('products'); setShowMobileMenu(false); }}>
                  <i className="fas fa-shopping-bag"></i> Products
                </a>
                <a href="#" className={currentPage === 'about' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentPage('about'); setShowMobileMenu(false); }}>
                  <i className="fas fa-info-circle"></i> About
                </a>
                <a href="#" className={currentPage === 'contact' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); setShowMobileMenu(false); }}>
                  <i className="fas fa-phone"></i> Contact
                </a>
                
                <div className="mobile-cart-profile">
                  <button className="mobile-cart-btn" onClick={() => { setCurrentPage('cart'); setShowMobileMenu(false); }}>
                    <i className="fas fa-shopping-cart"></i> Cart ({getTotalItems()})
                    {getTotalItems() > 0 && <span className="cart-badge">{getTotalItems()}</span>}
                  </button>
                  
                  <div className="mobile-profile-section">
                    {user ? (
                      <>
                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('profile'); setShowMobileMenu(false); }}>
                          <i className="fas fa-user-circle"></i> My Profile
                        </a>
                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('orders'); setShowMobileMenu(false); }}>
                          <i className="fas fa-shopping-bag"></i> My Orders
                        </a>
                        <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); setShowMobileMenu(false); }} style={{color: '#e53e3e'}}>
                          <i className="fas fa-sign-out-alt"></i> Logout
                        </a>
                      </>
                    ) : (
                      <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('login'); setShowMobileMenu(false); }}>
                        <i className="fas fa-user"></i> Login
                      </a>
                    )}
                  </div>
                </div>
              </nav>
              
              <div className="search-bar">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && setCurrentPage('products')}
                />
                <button onClick={() => setCurrentPage('products')}>
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </div>

            <div className="header-right">
              <button className="cart-btn" onClick={() => setCurrentPage('cart')}>
                <i className="fas fa-shopping-cart"></i> Cart
                {getTotalItems() > 0 && <span className="cart-badge">{getTotalItems()}</span>}
              </button>
              {user ? (
                <div className="profile-dropdown">
                  <button className="profile-btn" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
                    <i className="fas fa-user-circle"></i>
                    <span>{user.name.split(' ')[0]}</span>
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
                      <button className="dropdown-item" onClick={() => { setCurrentPage('profile'); setShowProfileDropdown(false); }}>
                        <i className="fas fa-user-edit"></i> My Profile
                      </button>
                      <button className="dropdown-item" onClick={() => { setCurrentPage('orders'); setShowProfileDropdown(false); }}>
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
                <button className="btn btn-primary" onClick={() => setCurrentPage('login')}>
                  <i className="fas fa-user"></i> Login
                </button>
              )}
              

            </div>
          </div>
        </header>
      )}

      {!isAdminPage && (
        <div className="offers-banner">
          <div className="offer-text">
            <span>🔥 MEGA SALE: Up to 50% OFF</span>
            <span>🚚 Free Delivery on All Orders</span>
            <span>⚡ 10-Minute Delivery Available</span>
            <span>🌱 Fresh & Organic Products</span>
            <span>💰 Best Prices Guaranteed</span>
            <span>🛒 Shop Now & Save Big</span>
            <span>🔥 MEGA SALE: Up to 50% OFF</span>
            <span>🚚 Free Delivery on All Orders</span>
            <span>⚡ 10-Minute Delivery Available</span>
            <span>🌱 Fresh & Organic Products</span>
            <span>💰 Best Prices Guaranteed</span>
            <span>🛒 Shop Now & Save Big</span>
          </div>
        </div>
      )}

      {!isAdminPage && (
        <div className="bottom-nav">
          <button className={`bottom-nav-item ${currentPage === 'home' ? 'active' : ''}`} onClick={() => setCurrentPage('home')}>
            <i className="fas fa-home"></i>
            <span>Home</span>
          </button>
          <button className={`bottom-nav-item ${currentPage === 'products' ? 'active' : ''}`} onClick={() => setCurrentPage('products')}>
            <i className="fas fa-shopping-bag"></i>
            <span>Products</span>
          </button>
          <button className={`bottom-nav-item ${currentPage === 'cart' ? 'active' : ''}`} onClick={() => setCurrentPage('cart')}>
            <i className="fas fa-shopping-cart"></i>
            <span>Cart</span>
            {getTotalItems() > 0 && <span className="bottom-nav-badge">{getTotalItems()}</span>}
          </button>
          <button className={`bottom-nav-item ${currentPage === 'about' ? 'active' : ''}`} onClick={() => setCurrentPage('about')}>
            <i className="fas fa-info-circle"></i>
            <span>About</span>
          </button>
          <button className={`bottom-nav-item ${currentPage === 'contact' ? 'active' : ''}`} onClick={() => setCurrentPage('contact')}>
            <i className="fas fa-phone"></i>
            <span>Contact</span>
          </button>
          <button className={`bottom-nav-item ${user ? (currentPage === 'profile' || currentPage === 'orders' ? 'active' : '') : (currentPage === 'login' ? 'active' : '')}`} onClick={() => setCurrentPage(user ? 'profile' : 'login')}>
            <i className={`fas ${user ? 'fa-user-circle' : 'fa-user'}`}></i>
            <span>{user ? 'Profile' : 'Login'}</span>
          </button>
        </div>
      )}

      {!hideAuthElements && !isAdminPage && getTotalItems() > 0 && (
        <div className="floating-cart" onClick={() => setCurrentPage('cart')}>
          <i className="fas fa-shopping-cart"></i>
          <span className="cart-count">{getTotalItems()}</span>
        </div>
      )}

      <main className="main">
        {renderPage()}
      </main>

      {!isAdminPage && (
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <div className="footer-logo">
                  <i className="fas fa-leaf"></i>
                  <span>FreshMart</span>
                </div>
                <p>Your trusted partner for fresh groceries delivered in 10 minutes. Quality products, unbeatable prices, lightning-fast delivery.</p>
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
                  <li><a href="#" onClick={() => setCurrentPage('home')}>Home</a></li>
                  <li><a href="#" onClick={() => setCurrentPage('products')}>Products</a></li>
                  <li><a href="#" onClick={() => setCurrentPage('about')}>About Us</a></li>
                  <li><a href="#" onClick={() => setCurrentPage('contact')}>Contact</a></li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Categories</h4>
                <ul>
                  <li><a href="#" onClick={() => { setSelectedCategory('flour'); setCurrentPage('products'); }}>Flours & Grains</a></li>
                  <li><a href="#" onClick={() => { setSelectedCategory('rice'); setCurrentPage('products'); }}>Rice Varieties</a></li>
                  <li><a href="#" onClick={() => { setSelectedCategory('dal'); setCurrentPage('products'); }}>Dals & Pulses</a></li>
                  <li><a href="#" onClick={() => { setSelectedCategory('oil'); setCurrentPage('products'); }}>Oils</a></li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Support</h4>
                <ul>
                  <li><a href="#" onClick={() => setCurrentPage('terms')}>Terms & Conditions</a></li>
                  <li><a href="#" onClick={() => setCurrentPage('privacy')}>Privacy Policy</a></li>
                  <li><a href="#" onClick={() => setCurrentPage('refund')}>Refund Policy</a></li>
                  <li><a href="#">Help Center</a></li>
                </ul>
              </div>
            </div>
            
            <div className="footer-bottom">
              <p>&copy; 2024 FreshMart. All rights reserved. | Made with ❤️ for fresh grocery delivery</p>
            </div>
          </div>
        </footer>
      )}

      {showBill && (
        <div className={`bill-modal ${showBill ? 'show' : ''}`}>
          <div className="bill-content">
            <div className="bill-header">
              <h2><i className="fas fa-receipt"></i> Order Bill</h2>
              <button className="close-btn" onClick={() => setShowBill(false)}>&times;</button>
            </div>
            <div className="bill-body">
              <div className="bill-info">
                <p><strong>Order ID:</strong> #FM{Date.now().toString().slice(-6)}</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                <p><strong>Customer:</strong> {user ? user.name : 'Guest User'}</p>
              </div>
              <div className="bill-items">
                {cartItems.map(item => (
                  <div key={item.id} className="bill-item">
                    <span>{item.name} (x{item.quantity})</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="bill-summary">
                <div className="bill-row total">
                  <span>Total Amount:</span>
                  <span>₹{getTotalPrice()}</span>
                </div>
              </div>
              <div className="bill-footer">
                <p>Thank you for shopping with FreshMart!</p>
                <div className="bill-actions">
                  <button className="btn btn-primary" onClick={async () => {
                    if (!user) {
                      showNotification('Please login to place order');
                      setCurrentPage('login');
                      return;
                    }
                    
                    try {
                      const orderData = {
                        items: cartItems.map(item => ({
                          productId: item._id || item.id,
                          name: item.name,
                          price: item.price,
                          quantity: item.quantity,
                          image: item.image
                        })),
                        totalAmount: getTotalPrice()
                      };
                      
                      const response = await ordersAPI.create(orderData);
                      setOrders([response.order, ...orders]);
                      showNotification('Order confirmed! Delivery in 10 minutes 🚚');
                      setShowBill(false);
                      setCartItems([]);
                    } catch (error) {
                      showNotification('Error placing order: ' + error.message);
                    }
                  }}>Confirm Order</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showOrderDetails && selectedOrder && (
        <div className={`bill-modal ${showOrderDetails ? 'show' : ''}`}>
          <div className="bill-content">
            <div className="bill-header">
              <h2><i className="fas fa-receipt"></i> Order Details</h2>
              <button className="close-btn" onClick={() => setShowOrderDetails(false)}>&times;</button>
            </div>
            <div className="bill-body">
              <div className="bill-info">
                <p><strong>Order ID:</strong> #{selectedOrder.orderId}</p>
                <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                <p><strong>Status:</strong> <span className={`status-badge ${selectedOrder.status}`}>{selectedOrder.status}</span></p>
              </div>
              <div className="bill-items">
                <h4>Items Ordered:</h4>
                {selectedOrder.items?.map((item, index) => (
                  <div key={index} className="bill-item">
                    <span>{item.name} (x{item.quantity})</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                )) || <p>No items found</p>}
              </div>
              <div className="bill-summary">
                <div className="bill-row total">
                  <span>Total Amount:</span>
                  <span>₹{selectedOrder.totalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}



    </div>
  );
}

export default App;