import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [otpStore, setOtpStore] = useState({});

  // Register new user
  const register = (userData) => {
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, message: 'Email already registered' };
    }
    
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      createdAt: new Date().toISOString()
    };
    
    setUsers([...users, newUser]);
    return { success: true, message: 'Registration successful!' };
  };

  // Login user
  const login = (email, password, isAdmin = false) => {
    if (isAdmin) {
      if (email === 'admin@freshmart.com' && password === 'admin123') {
        const adminUser = { id: 'admin', email, role: 'admin', name: 'Admin' };
        setCurrentUser(adminUser);
        return { success: true, message: 'Welcome Admin!', user: adminUser };
      }
      return { success: false, message: 'Invalid admin credentials' };
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }
    
    setCurrentUser({ ...user, role: 'user' });
    return { success: true, message: `Welcome back, ${user.name}!`, user: { ...user, role: 'user' } };
  };

  // Logout user
  const logout = () => {
    setCurrentUser(null);
    return { success: true, message: 'Logged out successfully!' };
  };

  // Generate OTP for password reset
  const generateOTP = (email) => {
    const user = users.find(u => u.email === email);
    if (!user) {
      return { success: false, message: 'Email not found' };
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpStore({ ...otpStore, [email]: { otp, expiresAt: Date.now() + 300000 } }); // 5 min expiry
    
    console.log(`OTP for ${email}: ${otp}`); // In real app, send via email
    return { success: true, message: `OTP sent to ${email}`, otp }; // Remove otp in production
  };

  // Verify OTP
  const verifyOTP = (email, otp) => {
    const otpData = otpStore[email];
    if (!otpData) {
      return { success: false, message: 'No OTP generated for this email' };
    }
    
    if (Date.now() > otpData.expiresAt) {
      return { success: false, message: 'OTP expired. Please request a new one' };
    }
    
    if (otpData.otp !== otp) {
      return { success: false, message: 'Invalid OTP' };
    }
    
    return { success: true, message: 'OTP verified successfully' };
  };

  // Reset password
  const resetPassword = (email, newPassword) => {
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) {
      return { success: false, message: 'User not found' };
    }
    
    const updatedUsers = [...users];
    updatedUsers[userIndex].password = newPassword;
    setUsers(updatedUsers);
    
    // Clear OTP
    const newOtpStore = { ...otpStore };
    delete newOtpStore[email];
    setOtpStore(newOtpStore);
    
    return { success: true, message: 'Password reset successfully!' };
  };

  const value = {
    users,
    currentUser,
    register,
    login,
    logout,
    generateOTP,
    verifyOTP,
    resetPassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
