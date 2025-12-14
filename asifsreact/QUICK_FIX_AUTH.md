# Quick Fix for Authentication

## Problem
Current App.jsx allows login with any email/password without validation.

## Solution
Add user storage and validation to your existing App.jsx.

## Add these state variables at the top of App component:

```jsx
const [registeredUsers, setRegisteredUsers] = useState([]);
const [otpStore, setOtpStore] = useState({});
```

## Replace handleSignup function with:

```jsx
const handleSignup = (e) => {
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
    // Check if email already exists
    const existingUser = registeredUsers.find(u => u.email === formData.email);
    if (existingUser) {
      setAuthErrors({ email: 'Email already registered. Please login.' });
      return;
    }
    
    // Register new user
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password
    };
    setRegisteredUsers([...registeredUsers, newUser]);
    showNotification('Account created successfully! Please login.');
    setCurrentPage('login');
  }
};
```

## Replace handleLogin function with:

```jsx
const handleLogin = (e) => {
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
    // Find user in registered users
    const foundUser = registeredUsers.find(
      u => u.email === formData.email && u.password === formData.password
    );
    
    if (!foundUser) {
      setAuthErrors({ general: 'Invalid email or password. Please check your credentials or sign up.' });
      return;
    }
    
    setUser({ name: foundUser.name, email: foundUser.email });
    setCurrentPage('home');
    showNotification(`Welcome back, ${foundUser.name}!`);
  }
};
```

## Replace handleForgotPassword function with:

```jsx
const [forgotStep, setForgotStep] = useState(1);
const [forgotEmail, setForgotEmail] = useState('');
const [enteredOTP, setEnteredOTP] = useState('');

const handleForgotPassword = (e) => {
  e.preventDefault();
  
  if (forgotStep === 1) {
    // Step 1: Generate OTP
    const email = e.target.email.value;
    const user = registeredUsers.find(u => u.email === email);
    
    if (!user) {
      setAuthErrors({ email: 'Email not found. Please sign up first.' });
      return;
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpStore({ ...otpStore, [email]: { otp, expiresAt: Date.now() + 300000 } });
    setForgotEmail(email);
    alert(`Your OTP is: ${otp}\n(In production, this will be sent to your email)`);
    setForgotStep(2);
    setAuthErrors({});
    
  } else if (forgotStep === 2) {
    // Step 2: Verify OTP
    const otp = e.target.otp.value;
    const otpData = otpStore[forgotEmail];
    
    if (!otpData) {
      setAuthErrors({ otp: 'No OTP generated' });
      return;
    }
    
    if (Date.now() > otpData.expiresAt) {
      setAuthErrors({ otp: 'OTP expired. Please request a new one.' });
      return;
    }
    
    if (otpData.otp !== otp) {
      setAuthErrors({ otp: 'Invalid OTP' });
      return;
    }
    
    setEnteredOTP(otp);
    setForgotStep(3);
    setAuthErrors({});
    
  } else if (forgotStep === 3) {
    // Step 3: Reset Password
    const newPassword = e.target.newPassword.value;
    const confirmPassword = e.target.confirmPassword.value;
    
    const errors = {};
    if (!newPassword) errors.newPassword = 'Password is required';
    else if (newPassword.length < 6) errors.newPassword = 'Password must be at least 6 characters';
    if (newPassword !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
    
    if (Object.keys(errors).length > 0) {
      setAuthErrors(errors);
      return;
    }
    
    // Update password
    const updatedUsers = registeredUsers.map(u => 
      u.email === forgotEmail ? { ...u, password: newPassword } : u
    );
    setRegisteredUsers(updatedUsers);
    
    showNotification('Password reset successfully! Please login.');
    setForgotStep(1);
    setForgotEmail('');
    setEnteredOTP('');
    setCurrentPage('login');
  }
};
```

## Update LoginPage to remove name field:

```jsx
const LoginPage = () => (
  <div className="page-content">
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <i className="fas fa-sign-in-alt"></i>
          <h2>Welcome Back!</h2>
          <p>Login to your FreshMart account</p>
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
          <button type="submit" className="btn btn-primary btn-block auth-btn">
            <i className="fas fa-sign-in-alt"></i> Login to Account
          </button>
          <div className="auth-links">
            <a href="#" onClick={() => setCurrentPage('forgot')}><i className="fas fa-key"></i> Forgot Password?</a>
            <a href="#" onClick={() => setCurrentPage('signup')}><i className="fas fa-user-plus"></i> Create Account</a>
          </div>
        </form>
      </div>
    </div>
  </div>
);
```

## Update ForgotPasswordPage with 3 steps:

```jsx
const ForgotPasswordPage = () => (
  <div className="page-content">
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <i className="fas fa-key"></i>
          <h2>Reset Password</h2>
          <p>
            {forgotStep === 1 && 'Enter your email to receive OTP'}
            {forgotStep === 2 && 'Enter the OTP sent to your email'}
            {forgotStep === 3 && 'Create a new password'}
          </p>
        </div>
        
        {forgotStep === 1 && (
          <form onSubmit={handleForgotPassword}>
            <div className="form-group">
              <label><i className="fas fa-envelope"></i> Email Address</label>
              <input type="email" name="email" placeholder="Enter your email" className={authErrors.email ? 'error' : ''} />
              {authErrors.email && <span className="error-text">{authErrors.email}</span>}
            </div>
            <button type="submit" className="btn btn-primary btn-block auth-btn">
              <i className="fas fa-paper-plane"></i> Send OTP
            </button>
            <div className="auth-links">
              <a href="#" onClick={() => setCurrentPage('login')}><i className="fas fa-arrow-left"></i> Back to Login</a>
            </div>
          </form>
        )}
        
        {forgotStep === 2 && (
          <form onSubmit={handleForgotPassword}>
            <div className="form-group">
              <label><i className="fas fa-lock"></i> Enter OTP</label>
              <input type="text" name="otp" placeholder="Enter 6-digit OTP" maxLength="6" className={authErrors.otp ? 'error' : ''} />
              {authErrors.otp && <span className="error-text">{authErrors.otp}</span>}
            </div>
            <button type="submit" className="btn btn-primary btn-block auth-btn">
              <i className="fas fa-check"></i> Verify OTP
            </button>
            <div className="auth-links">
              <a href="#" onClick={() => setForgotStep(1)}><i className="fas fa-arrow-left"></i> Change Email</a>
            </div>
          </form>
        )}
        
        {forgotStep === 3 && (
          <form onSubmit={handleForgotPassword}>
            <div className="form-group">
              <label><i className="fas fa-lock"></i> New Password</label>
              <input type="password" name="newPassword" placeholder="Enter new password" className={authErrors.newPassword ? 'error' : ''} />
              {authErrors.newPassword && <span className="error-text">{authErrors.newPassword}</span>}
            </div>
            <div className="form-group">
              <label><i className="fas fa-lock"></i> Confirm Password</label>
              <input type="password" name="confirmPassword" placeholder="Confirm new password" className={authErrors.confirmPassword ? 'error' : ''} />
              {authErrors.confirmPassword && <span className="error-text">{authErrors.confirmPassword}</span>}
            </div>
            <button type="submit" className="btn btn-primary btn-block auth-btn">
              <i className="fas fa-check"></i> Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  </div>
);
```

## Test Flow:

1. **Signup**: Create account with email/password
2. **Login**: Try wrong password → Error. Try correct → Success
3. **Forgot Password**: 
   - Enter email → Get OTP
   - Enter OTP → Verify
   - Set new password → Success
   - Login with new password

