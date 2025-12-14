import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const SignupPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = register(formData);
    if (result.success) {
      alert(result.message);
      navigate('/login');
    } else {
      setErrors({ email: result.message });
    }
  };

  return (
    <div className="page-content auth-page">
      <div className="auth-split-container">
        <div className="auth-image-side">
          <div className="auth-image-overlay"></div>
          <div className="auth-image-content">
            <div className="auth-brand">
              <i className="fas fa-leaf"></i>
              <h1>FreshMart</h1>
            </div>
            <h2>Fresh Groceries in 10 Minutes</h2>
            <p>Your trusted partner for quality products delivered super fast</p>
            <div className="auth-features">
              <div className="auth-feature-item">
                <i className="fas fa-shipping-fast"></i>
                <span>10-Min Delivery</span>
              </div>
              <div className="auth-feature-item">
                <i className="fas fa-leaf"></i>
                <span>Farm Fresh</span>
              </div>
              <div className="auth-feature-item">
                <i className="fas fa-tags"></i>
                <span>Best Prices</span>
              </div>
            </div>
          </div>
        </div>
        <div className="auth-form-side">
          <div className="auth-form-container">
            <div className="auth-header">
                <i className="fas fa-user-plus"></i>
                <h2>Create Account</h2>
                <p>Sign up to start shopping</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label><i className="fas fa-user"></i> Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" className={errors.name ? 'error' : ''} />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label><i className="fas fa-envelope"></i> Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label><i className="fas fa-lock"></i> Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Create a password" className={errors.password ? 'error' : ''} />
                  {errors.password && <span className="error-text">{errors.password}</span>}
                </div>
                <div className="form-group">
                  <label><i className="fas fa-lock"></i> Confirm Password</label>
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" className={errors.confirmPassword ? 'error' : ''} />
                  {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                </div>
                <button type="submit" className="btn btn-primary btn-block auth-btn">
                  <i className="fas fa-user-plus"></i> Create Account
                </button>
                <div className="auth-links">
                  <a href="#" onClick={() => navigate('/login')}><i className="fas fa-sign-in-alt"></i> Already have an account? Login</a>
                </div>
              </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
