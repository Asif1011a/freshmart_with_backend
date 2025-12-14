import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [notification, setNotification] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showBill, setShowBill] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const products = [
    { id: 1, name: 'Premium Flour', price: 100, oldPrice: 200, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', discount: '50% OFF', rating: 4.5, inStock: true },
    { id: 2, name: 'Basmati Rice', price: 126, oldPrice: 180, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', discount: '30% OFF', rating: 4.8, inStock: true },
    { id: 3, name: 'Cooking Oil', price: 90, oldPrice: 150, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '40% OFF', rating: 4.3, inStock: true },
    { id: 4, name: 'Spice Combo', price: 90, oldPrice: 120, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '25% OFF', rating: 4.6, inStock: true },
    { id: 5, name: 'Toor Dal', price: 140, oldPrice: 160, category: 'dal', image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=300&h=200&fit=crop', discount: '12% OFF', rating: 4.4, inStock: true },
    { id: 6, name: 'Wheat Flour', price: 85, oldPrice: 100, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', discount: '15% OFF', rating: 4.2, inStock: true },
    { id: 7, name: 'Sunflower Oil', price: 120, oldPrice: 140, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '14% OFF', rating: 4.7, inStock: true },
    { id: 8, name: 'Garam Masala', price: 45, oldPrice: 60, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '25% OFF', rating: 4.9, inStock: true },
    { id: 9, name: 'Brown Rice', price: 150, oldPrice: 180, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', discount: '17% OFF', rating: 4.1, inStock: true },
    { id: 10, name: 'Coconut Oil', price: 180, oldPrice: 220, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '18% OFF', rating: 4.5, inStock: true },
    { id: 11, name: 'Moong Dal', price: 120, oldPrice: 140, category: 'dal', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=200&fit=crop', discount: '14% OFF', rating: 4.3, inStock: true },
    { id: 12, name: 'Turmeric Powder', price: 35, oldPrice: 50, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '30% OFF', rating: 4.8, inStock: true },
    { id: 13, name: 'Chana Dal', price: 110, oldPrice: 130, category: 'dal', image: 'https://images.unsplash.com/photo-1610450949065-1f2841536c88?w=300&h=200&fit=crop', discount: '15% OFF', rating: 4.2, inStock: true },
    { id: 14, name: 'Mustard Oil', price: 160, oldPrice: 200, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '20% OFF', rating: 4.4, inStock: true },
    { id: 15, name: 'Red Chili Powder', price: 40, oldPrice: 55, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '27% OFF', rating: 4.6, inStock: true },
    { id: 16, name: 'Jasmine Rice', price: 200, oldPrice: 250, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', discount: '20% OFF', rating: 4.7, inStock: true },
    { id: 17, name: 'Besan Flour', price: 80, oldPrice: 100, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', discount: '20% OFF', rating: 4.3, inStock: true },
    { id: 18, name: 'Urad Dal', price: 130, oldPrice: 150, category: 'dal', image: 'https://images.unsplash.com/photo-1571197119282-7c4e2b2d7b4a?w=300&h=200&fit=crop', discount: '13% OFF', rating: 4.1, inStock: true },
    { id: 19, name: 'Olive Oil', price: 350, oldPrice: 400, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '12% OFF', rating: 4.8, inStock: true },
    { id: 20, name: 'Coriander Powder', price: 30, oldPrice: 40, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '25% OFF', rating: 4.5, inStock: true },
    { id: 21, name: 'Sona Masoori Rice', price: 110, oldPrice: 140, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', discount: '21% OFF', rating: 4.4, inStock: true },
    { id: 22, name: 'Maida Flour', price: 60, oldPrice: 75, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', discount: '20% OFF', rating: 4.0, inStock: true },
    { id: 23, name: 'Masoor Dal', price: 125, oldPrice: 145, category: 'dal', image: 'https://images.unsplash.com/photo-1628773822503-930a7eaecf80?w=300&h=200&fit=crop', discount: '14% OFF', rating: 4.3, inStock: true },
    { id: 24, name: 'Sesame Oil', price: 220, oldPrice: 260, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '15% OFF', rating: 4.6, inStock: true },
    { id: 25, name: 'Cumin Powder', price: 50, oldPrice: 65, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '23% OFF', rating: 4.7, inStock: true },
    { id: 26, name: 'Parboiled Rice', price: 95, oldPrice: 120, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', discount: '21% OFF', rating: 4.2, inStock: true },
    { id: 27, name: 'Ragi Flour', price: 70, oldPrice: 90, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', discount: '22% OFF', rating: 4.4, inStock: true },
    { id: 28, name: 'Arhar Dal', price: 135, oldPrice: 155, category: 'dal', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop', discount: '13% OFF', rating: 4.2, inStock: true },
    { id: 29, name: 'Groundnut Oil', price: 140, oldPrice: 170, category: 'oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop', discount: '18% OFF', rating: 4.3, inStock: true },
    { id: 30, name: 'Black Pepper Powder', price: 80, oldPrice: 100, category: 'spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=200&fit=crop', discount: '20% OFF', rating: 4.8, inStock: true },
    { id: 31, name: 'Broken Rice', price: 75, oldPrice: 95, category: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', discount: '21% OFF', rating: 4.0, inStock: true },
    { id: 32, name: 'Jowar Flour', price: 65, oldPrice: 80, category: 'flour', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', discount: '19% OFF', rating: 4.1, inStock: true }
  ];

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛒', count: products.length },
    { id: 'flour', name: 'Flours & Grains', icon: '🌾', count: products.filter(p => p.category === 'flour').length },
    { id: 'rice', name: 'Rice Varieties', icon: '🍚', count: products.filter(p => p.category === 'rice').length },
    { id: 'dal', name: 'Dals & Pulses', icon: '🫘', count: products.filter(p => p.category === 'dal').length },
    { id: 'oil', name: 'Cooking Oils', icon: '🫒', count: products.filter(p => p.category === 'oil').length },
    { id: 'spices', name: 'Spices & Masalas', icon: '🌶️', count: products.filter(p => p.category === 'spices').length }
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

  const value = {
    cartItems, setCartItems, notification, searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory, showBill, setShowBill,
    user, setUser, orders, setOrders, showProfileDropdown, setShowProfileDropdown,
    products, categories, showNotification, addToCart, removeFromCart,
    getTotalItems, getTotalPrice
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
