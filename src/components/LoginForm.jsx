import { useState } from 'react';

const LoginForm = ({ onLogin, onNavigateToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ username, password });
  };

  return (
    <div className="card">
      <h1>Welcome Back</h1>
      <p className="subtitle">Please enter your details to sign in</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            placeholder="Enter your username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        <button type="submit" className="btn">Sign In</button>
      </form>
      <div className="footer-link">
        Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToRegister(); }}>Create Account</a>
      </div>
    </div>
  );
};

export default LoginForm;
