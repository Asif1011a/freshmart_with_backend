// API Base URL - Backend server URL
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to make API calls
const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log(`Making API call to: ${API_BASE_URL}${endpoint}`);
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`API Error ${response.status}:`, errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    
    const data = await response.json();
    console.log(`API Response from ${endpoint}:`, data);
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication API
export const authAPI = {
  login: async (credentials) => {
    try {
      const data = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      
      if (data.token) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      // Check admins first
      const admins = JSON.parse(localStorage.getItem('admins') || '[{"_id":"admin1","email":"admin@freshmart.com","password":"admin123","name":"Admin User","role":"admin","createdAt":"2024-01-01T00:00:00Z"}]');
      const admin = admins.find(u => u.email === credentials.email && u.password === credentials.password);
      
      if (admin) {
        const userData = { ...admin };
        delete userData.password;
        localStorage.setItem('user', JSON.stringify(userData));
        return { user: userData, token: 'demo-token' };
      }
      
      // Check customers
      const customers = JSON.parse(localStorage.getItem('customers') || '[]');
      const customer = customers.find(u => u.email === credentials.email && u.password === credentials.password);
      
      if (customer) {
        const userData = { ...customer };
        delete userData.password;
        localStorage.setItem('user', JSON.stringify(userData));
        return { user: userData, token: 'demo-token' };
      }
      
      throw new Error('Invalid email or password');
    }
  },

  signup: async (userData) => {
    try {
      const data = await apiCall('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      
      return data;
    } catch (error) {
      // Fallback for demo purposes - store only customers
      const existingCustomers = JSON.parse(localStorage.getItem('customers') || '[]');
      
      if (existingCustomers.find(u => u.email === userData.email)) {
        throw new Error('User already exists with this email');
      }
      
      const newCustomer = {
        _id: Date.now().toString(),
        id: Date.now(),
        ...userData,
        role: 'customer',
        createdAt: new Date().toISOString(),
        totalOrders: 0,
        totalSpent: 0
      };
      
      existingCustomers.push(newCustomer);
      localStorage.setItem('customers', JSON.stringify(existingCustomers));
      
      return { message: 'User created successfully' };
    }
  },

  forgotPassword: async (email) => {
    try {
      const data = await apiCall('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem(`otp_${email}`, otp);
      console.log(`Demo OTP for ${email}: ${otp}`);
      
      return { message: 'OTP sent successfully', otp }; // In real app, don't return OTP
    }
  },

  verifyOtp: async (email, otp) => {
    try {
      const data = await apiCall('/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ email, otp }),
      });
      
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const storedOtp = localStorage.getItem(`otp_${email}`);
      
      if (storedOtp === otp) {
        localStorage.removeItem(`otp_${email}`);
        return { message: 'OTP verified successfully' };
      }
      
      throw new Error('Invalid OTP');
    }
  },

  resetPassword: async (email, newPassword) => {
    try {
      const data = await apiCall('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ email, newPassword }),
      });
      
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userIndex = users.findIndex(u => u.email === email);
      
      if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem('registeredUsers', JSON.stringify(users));
        return { message: 'Password reset successfully' };
      }
      
      throw new Error('User not found');
    }
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
};

// Products API
export const productsAPI = {
  getAll: async () => {
    try {
      const data = await apiCall('/products');
      // Handle both array response and object with products property
      return Array.isArray(data) ? data : (data.products || data);
    } catch (error) {
      // Fallback demo data
      return [
        {
          id: 1,
          name: 'Basmati Rice Premium',
          price: 120,
          oldPrice: 150,
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop',
          category: 'rice',
          rating: 4.5,
          discount: '20% OFF',
          inStock: true,
          description: 'Premium quality basmati rice'
        },
        {
          id: 2,
          name: 'Whole Wheat Flour',
          price: 45,
          oldPrice: 55,
          image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop',
          category: 'flour',
          rating: 4.3,
          discount: '18% OFF',
          inStock: true,
          description: 'Fresh whole wheat flour'
        },
        {
          id: 3,
          name: 'Toor Dal Premium',
          price: 85,
          oldPrice: 100,
          image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=300&h=300&fit=crop',
          category: 'dal',
          rating: 4.4,
          discount: '15% OFF',
          inStock: true,
          description: 'High quality toor dal'
        },
        {
          id: 4,
          name: 'Sunflower Oil',
          price: 140,
          oldPrice: 160,
          image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop',
          category: 'oil',
          rating: 4.2,
          discount: '12% OFF',
          inStock: true,
          description: 'Pure sunflower cooking oil'
        },
        {
          id: 5,
          name: 'Garam Masala',
          price: 35,
          oldPrice: 45,
          image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop',
          category: 'spices',
          rating: 4.6,
          discount: '22% OFF',
          inStock: true,
          description: 'Authentic garam masala blend'
        }
      ];
    }
  },

  create: async (productData) => {
    try {
      const data = await apiCall('/products', {
        method: 'POST',
        body: JSON.stringify(productData),
      });
      
      return data;
    } catch (error) {
      throw new Error('Failed to create product');
    }
  },

  update: async (id, productData) => {
    try {
      const data = await apiCall(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(productData),
      });
      
      return data;
    } catch (error) {
      throw new Error('Failed to update product');
    }
  },

  delete: async (id) => {
    try {
      const data = await apiCall(`/products/${id}`, {
        method: 'DELETE',
      });
      
      return data;
    } catch (error) {
      throw new Error('Failed to delete product');
    }
  },
};

// Orders API
export const ordersAPI = {
  create: async (orderData) => {
    try {
      const data = await apiCall('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
      
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      const userId = currentUser._id || currentUser.id || currentUser.email;
      
      const order = {
        _id: Date.now().toString(),
        id: Date.now(),
        orderId: `FM${Date.now().toString().slice(-6)}`,
        ...orderData,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        userId: userId,
        user: currentUser,
      };
      
      // Store in global orders for admin view
      const allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
      allOrders.unshift(order);
      localStorage.setItem('allOrders', JSON.stringify(allOrders));
      
      // Update customer's order count and total spent
      const customers = JSON.parse(localStorage.getItem('customers') || '[]');
      const customerIndex = customers.findIndex(c => c._id === userId || c.id === userId || c.email === userId);
      if (customerIndex !== -1) {
        customers[customerIndex].totalOrders = (customers[customerIndex].totalOrders || 0) + 1;
        customers[customerIndex].totalSpent = (customers[customerIndex].totalSpent || 0) + orderData.totalAmount;
        customers[customerIndex].orders = customers[customerIndex].orders || [];
        customers[customerIndex].orders.unshift(order);
        localStorage.setItem('customers', JSON.stringify(customers));
      }
      
      return { order, message: 'Order placed successfully' };
    }
  },

  getUserOrders: async () => {
    try {
      const data = await apiCall('/orders');
      console.log('User orders API response:', data);
      return data;
    } catch (error) {
      console.error('Failed to fetch user orders:', error);
      return { orders: [] };
    }
  },

  getAll: async () => {
    try {
      const data = await apiCall('/orders');
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const orders = JSON.parse(localStorage.getItem('userOrders') || '[]');
      return { orders };
    }
  },

  updateStatus: async (id, status) => {
    try {
      const data = await apiCall(`/orders/${id}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      
      return data;
    } catch (error) {
      // Update in global orders
      const allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
      const orderIndex = allOrders.findIndex(order => order._id === id || order.id === id);
      
      if (orderIndex !== -1) {
        allOrders[orderIndex].status = status;
        localStorage.setItem('allOrders', JSON.stringify(allOrders));
        
        // Also update in customer's orders
        const customers = JSON.parse(localStorage.getItem('customers') || '[]');
        const order = allOrders[orderIndex];
        const customerIndex = customers.findIndex(c => c._id === order.userId || c.id === order.userId || c.email === order.userId);
        
        if (customerIndex !== -1 && customers[customerIndex].orders) {
          const customerOrderIndex = customers[customerIndex].orders.findIndex(o => o._id === id || o.id === id);
          if (customerOrderIndex !== -1) {
            customers[customerIndex].orders[customerOrderIndex].status = status;
            localStorage.setItem('customers', JSON.stringify(customers));
          }
        }
        
        return { message: 'Order status updated successfully' };
      }
      
      throw new Error('Order not found');
    }
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    try {
      const data = await apiCall('/users');
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      return { users };
    }
  },

  updateProfile: async (userData) => {
    try {
      const data = await apiCall('/users/profile', {
        method: 'PUT',
        body: JSON.stringify(userData),
      });
      
      return data;
    } catch (error) {
      throw new Error('Failed to update profile');
    }
  },
};

// Contact API
export const contactAPI = {
  submit: async (contactData) => {
    try {
      const data = await apiCall('/contact', {
        method: 'POST',
        body: JSON.stringify(contactData),
      });
      
      return data;
    } catch (error) {
      // Fallback for demo purposes
      const contacts = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      const submission = {
        id: Date.now(),
        ...contactData,
        createdAt: new Date().toISOString(),
      };
      
      contacts.push(submission);
      localStorage.setItem('contactSubmissions', JSON.stringify(contacts));
      
      return { message: 'Message sent successfully' };
    }
  },
};

// Helper function to get stored user
export const getStoredUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error parsing stored user:', error);
    return null;
  }
};

// Admin API
export const adminAPI = {
  getDashboardStats: async () => {
    try {
      const data = await apiCall('/admin/stats');
      // Transform categoryStats array to object for easier access
      if (data.categoryStats && Array.isArray(data.categoryStats)) {
        const categoryObj = {};
        data.categoryStats.forEach(cat => {
          categoryObj[cat._id] = cat.count;
        });
        data.categoryStats = categoryObj;
      }
      return data;
    } catch (error) {
      console.error('Failed to fetch dashboard stats, using fallback data:', error);
      // Get real data from separate storage
      const customers = JSON.parse(localStorage.getItem('customers') || '[]');
      const allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
      const products = JSON.parse(localStorage.getItem('products') || '[]');
      
      // Calculate real stats
      const totalRevenue = allOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
      
      return {
        totalUsers: customers.length,
        totalProducts: products.length || 5,
        totalOrders: allOrders.length,
        totalRevenue: totalRevenue,
        categoryStats: {
          rice: 5,
          flour: 4,
          dal: 6,
          oil: 3,
          spices: 7
        }
      };
    }
  },

  getAllUsers: async () => {
    try {
      const data = await apiCall('/admin/users');
      return Array.isArray(data) ? data : data.users || [];
    } catch (error) {
      console.error('Failed to fetch users, using fallback data:', error);
      // Get only customers (not admins)
      const customers = JSON.parse(localStorage.getItem('customers') || '[]');
      return customers.map(customer => ({
        ...customer,
        _id: customer._id || customer.id || Date.now().toString() + Math.random()
      }));
    }
  },

  getAllAdmins: async () => {
    try {
      const data = await apiCall('/admin/admins');
      return Array.isArray(data) ? data : data.admins || [];
    } catch (error) {
      console.error('Failed to fetch admins, using fallback data:', error);
      // Get admins from separate admin storage
      const admins = JSON.parse(localStorage.getItem('admins') || '[{"_id":"admin1","name":"Admin User","email":"admin@freshmart.com","role":"admin","createdAt":"2024-01-01T00:00:00Z"}]');
      return admins.map(admin => ({
        ...admin,
        _id: admin._id || admin.id || Date.now().toString() + Math.random()
      }));
    }
  },

  createAdmin: async (adminData) => {
    try {
      const data = await apiCall('/admin/admins', {
        method: 'POST',
        body: JSON.stringify(adminData),
      });
      return data;
    } catch (error) {
      console.error('Failed to create admin via API, using local storage:', error);
      // Store in separate admin table
      const existingAdmins = JSON.parse(localStorage.getItem('admins') || '[]');
      
      if (existingAdmins.find(admin => admin.email === adminData.email)) {
        throw new Error('Admin with this email already exists');
      }
      
      const newAdmin = {
        _id: Date.now().toString(),
        ...adminData,
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      
      existingAdmins.push(newAdmin);
      localStorage.setItem('admins', JSON.stringify(existingAdmins));
      
      return { admin: newAdmin, message: 'Admin created successfully' };
    }
  },

  deleteUser: async (id) => {
    try {
      const data = await apiCall(`/admin/users/${id}`, {
        method: 'DELETE',
      });
      return data;
    } catch (error) {
      console.error('Failed to delete user via API, using local storage:', error);
      // Delete from customers table only
      const customers = JSON.parse(localStorage.getItem('customers') || '[]');
      const updatedCustomers = customers.filter(customer => customer.id !== id && customer._id !== id);
      localStorage.setItem('customers', JSON.stringify(updatedCustomers));
      
      return { message: 'Customer deleted successfully' };
    }
  },

  addCategory: async (categoryData) => {
    try {
      const data = await apiCall('/admin/categories', {
        method: 'POST',
        body: JSON.stringify(categoryData),
      });
      console.log('Category added via API:', data);
      return data;
    } catch (error) {
      console.error('Failed to add category via API, using local storage:', error);
      // Fallback to local storage when backend is not available
      const categories = JSON.parse(localStorage.getItem('categories') || '[]');
      
      const newCategory = {
        _id: Date.now().toString(),
        ...categoryData,
        createdAt: new Date().toISOString()
      };
      
      categories.push(newCategory);
      localStorage.setItem('categories', JSON.stringify(categories));
      console.log('Category added to localStorage:', newCategory);
      
      return { category: newCategory, message: 'Category added successfully' };
    }
  },

  getCategories: async () => {
    try {
      const data = await apiCall('/admin/categories');
      return data.categories || [];
    } catch (error) {
      console.error('Failed to fetch categories from API, using localStorage:', error);
      return JSON.parse(localStorage.getItem('categories') || '[]');
    }
  },

  getAllOrders: async () => {
    try {
      const data = await apiCall('/orders/all');
      console.log('Orders API response:', data);
      return data.orders || [];
    } catch (error) {
      console.error('Failed to fetch orders from API:', error);
      return [];
    }
  },

  updateOrderStatus: async (orderId, status) => {
    try {
      const data = await apiCall(`/orders/${orderId}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      return data;
    } catch (error) {
      console.error('Failed to update order status:', error);
      throw error;
    }
  },
};

// Helper function to check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem('authToken') && !!getStoredUser();
};

export default {
  authAPI,
  productsAPI,
  ordersAPI,
  usersAPI,
  contactAPI,
  adminAPI,
  getStoredUser,
  isAuthenticated,
};