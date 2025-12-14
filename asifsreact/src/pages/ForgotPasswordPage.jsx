import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const ForgotPasswordPage = () => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [generatedOTP, setGeneratedOTP] = useState('');
  const { generateOTP, verifyOTP, resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrors({ email: 'Email is required' });
      return;
    }

    const result = generateOTP(email);
    if (result.success) {
      setGeneratedOTP(result.otp); // For demo purposes - remove in production
      alert(`${result.message}\n\nYour OTP is: ${result.otp}\n(In production, this will be sent to your email)`);
      setStep(2);
      setErrors({});
    } else {
      setErrors({ email: result.message });
    }
  };

  const handleOTPSubmit = (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      setErrors({ otp: 'OTP is required' });
      return;
    }

    const result = verifyOTP(email, otp);
    if (result.success) {
      setStep(3);
      setErrors({});
    } else {
      setErrors({ otp: result.message });
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!newPassword) newErrors.newPassword = 'Password is required';
    else if (newPassword.length < 6) newErrors.newPassword = 'Password must be at least 6 characters';
    if (newPassword !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = resetPassword(email, newPassword);
    if (result.success) {
      alert(result.message);
      navigate('/login');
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
            <i className="fas fa-key"></i>
            <h2>Reset Password</h2>
            <p>
              {step === 1 && 'Enter your email to receive OTP'}
              {step === 2 && 'Enter the OTP sent to your email'}
              {step === 3 && 'Create a new password'}
            </p>
          </div>

          {step === 1 && (
            <form onSubmit={handleEmailSubmit}>
              <div className="form-group">
                <label><i className="fas fa-envelope"></i> Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => { setEmail(e.target.value); setErrors({}); }}
                  placeholder="Enter your email" 
                  className={errors.email ? 'error' : ''} 
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-block auth-btn">
                <i className="fas fa-paper-plane"></i> Send OTP
              </button>
              <div className="auth-links">
                <a href="#" onClick={() => navigate('/login')}><i className="fas fa-arrow-left"></i> Back to Login</a>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleOTPSubmit}>
              <div className="form-group">
                <label><i className="fas fa-lock"></i> Enter OTP</label>
                <input 
                  type="text" 
                  value={otp} 
                  onChange={(e) => { setOtp(e.target.value); setErrors({}); }}
                  placeholder="Enter 6-digit OTP" 
                  maxLength="6"
                  className={errors.otp ? 'error' : ''} 
                />
                {errors.otp && <span className="error-text">{errors.otp}</span>}
                {generatedOTP && (
                  <div style={{marginTop: '0.5rem', padding: '0.5rem', background: '#f0fff4', borderRadius: '6px', fontSize: '12px'}}>
                    <strong>Demo OTP:</strong> {generatedOTP}
                  </div>
                )}
              </div>
              <button type="submit" className="btn btn-primary btn-block auth-btn">
                <i className="fas fa-check"></i> Verify OTP
              </button>
              <div className="auth-links">
                <a href="#" onClick={() => setStep(1)}><i className="fas fa-arrow-left"></i> Change Email</a>
                <a href="#" onClick={handleEmailSubmit}><i className="fas fa-redo"></i> Resend OTP</a>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handlePasswordSubmit}>
              {errors.general && <div className="error-text" style={{marginBottom: '1rem', textAlign: 'center'}}>{errors.general}</div>}
              <div className="form-group">
                <label><i className="fas fa-lock"></i> New Password</label>
                <input 
                  type="password" 
                  value={newPassword} 
                  onChange={(e) => { setNewPassword(e.target.value); setErrors({}); }}
                  placeholder="Enter new password" 
                  className={errors.newPassword ? 'error' : ''} 
                />
                {errors.newPassword && <span className="error-text">{errors.newPassword}</span>}
              </div>
              <div className="form-group">
                <label><i className="fas fa-lock"></i> Confirm Password</label>
                <input 
                  type="password" 
                  value={confirmPassword} 
                  onChange={(e) => { setConfirmPassword(e.target.value); setErrors({}); }}
                  placeholder="Confirm new password" 
                  className={errors.confirmPassword ? 'error' : ''} 
                />
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-block auth-btn">
                <i className="fas fa-check"></i> Reset Password
              </button>
            </form>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
