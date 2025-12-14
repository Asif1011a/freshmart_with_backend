import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { useApp } from '../AppContext';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const { setUser, showNotification } = useApp();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = login(formData.email, formData.password);
    if (result.success) {
      setUser(result.user);
      showNotification(result.message);
      navigate('/');
    } else {
      setErrors({ general: result.message });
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
                <i className="fas fa-sign-in-alt"></i>
                <h2>Welcome Back!</h2>
                <p>Login to your FreshMart account</p>
              </div>
              <form onSubmit={handleSubmit}>
                {errors.general && <div className="error-text" style={{marginBottom: '1rem', textAlign: 'center'}}>{errors.general}</div>}
                <div className="form-group">
                  <label><i className="fas fa-envelope"></i> Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label><i className="fas fa-lock"></i> Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" className={errors.password ? 'error' : ''} />
                  {errors.password && <span className="error-text">{errors.password}</span>}
                </div>
                <button type="submit" className="btn btn-primary btn-block auth-btn">
                  <i className="fas fa-sign-in-alt"></i> Login to Account
                </button>
                <div className="auth-links">
                  <a href="#" onClick={() => navigate('/forgot-password')}><i className="fas fa-key"></i> Forgot Password?</a>
                  <a href="#" onClick={() => navigate('/signup')}><i className="fas fa-user-plus"></i> Create Account</a>
                </div>
              </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
