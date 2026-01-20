import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [signUpData, setSignUpData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Admin'
  });

  const navigate = useNavigate();

  const roles = ['Admin', 'Mess Manager', 'Store Keeper', 'Chairman', 'Principal', 'Staff'];

  // Dummy users for demo
  const dummyUsers = {
    'admin@dce.edu': { password: 'admin123', name: 'Admin User', role: 'Admin' },
    'manager@dce.edu': { password: 'manager123', name: 'John Manager', role: 'Mess Manager' },
    'keeper@dce.edu': { password: 'keeper123', name: 'Sarah Keeper', role: 'Store Keeper' },
    'chairman@dce.edu': { password: 'chairman123', name: 'Dr. Raj Chairman', role: 'Chairman' },
    'principal@dce.edu': { password: 'principal123', name: 'Dr. Priya Principal', role: 'Principal' },
    'staff@dce.edu': { password: 'staff123', name: 'Mike Staff', role: 'Staff' }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = dummyUsers[email];
    
    if (user && user.password === password) {
      const userData = {
        name: user.name,
        email: email,
        role: user.role
      };

      localStorage.setItem('user', JSON.stringify(userData));
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
      navigate('/home');
    } else {
      alert('Invalid email or password');
    }
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!signUpData.name || !signUpData.email || !signUpData.password) {
      alert('Please fill all fields');
      return;
    }

    const userData = {
      name: signUpData.name,
      email: signUpData.email,
      role: signUpData.role
    };

    localStorage.setItem('user', JSON.stringify(userData));
    alert('Account created successfully! ');
    navigate('/home');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo-wrapper">
            <div className="logo-glow"></div>
            <img src="./logo.png" alt="DCE Logo" className="login-logo" />
          </div>
        </div>

        {/* Title Section */}
        <div className="title-section">
          <h1 className="college-name">Dhanalakshmi College of Engineering</h1>
          <p className="system-subtitle">Smart Mess Management Portal</p>
        </div>

        {/* Form Section */}
        <div className="form-section">
          {!showSignUp ? (
            <form className="login-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="form-input"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot password?</a>
              </div>

              <button type="submit" className="login-button">Login</button>

              <div className="signup-section">
                <p>Don't have an account?</p>
                <button
                  type="button"
                  className="signup-button"
                  onClick={() => setShowSignUp(true)}
                >
                  Sign up (Admin only)
                </button>
              </div>
            </form>
          ) : (
            <form className="login-form" onSubmit={handleSignUp}>
              <div className="form-group">
                <label htmlFor="signup-name">Name</label>
                <input
                  type="text"
                  id="signup-name"
                  value={signUpData.name}
                  onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
                  placeholder="Enter your name"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="signup-email">Email</label>
                <input
                  type="email"
                  id="signup-email"
                  value={signUpData.email}
                  onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                  placeholder="Enter your email"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="signup-password">Password</label>
                <input
                  type="password"
                  id="signup-password"
                  value={signUpData.password}
                  onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="signup-role">Role</label>
                <select
                  id="signup-role"
                  value={signUpData.role}
                  onChange={(e) => setSignUpData({ ...signUpData, role: e.target.value })}
                  className="form-select"
                >
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="login-button">Sign Up</button>

              <button
                type="button"
                className="back-to-login"
                onClick={() => setShowSignUp(false)}
              >
                Back to Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
