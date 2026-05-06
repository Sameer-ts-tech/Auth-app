import { useState } from 'react';

const RegisterForm = ({ onRegister, onNavigateToLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'USER'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(formData);
  };

  return (
    <div className="card">
      <h1>Create Account</h1>
      <p className="subtitle">Join our community today</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            id="username"
            placeholder="johndoe" 
            value={formData.username}
            onChange={handleChange}
            required 
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            id="email"
            placeholder="john@example.com" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
        </div>
        <div className="form-group">
          <label>Role</label>
          <select id="role" value={formData.role} onChange={handleChange}>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            id="password"
            placeholder="••••••••" 
            value={formData.password}
            onChange={handleChange}
            required 
          />
        </div>
        <button type="submit" className="btn">Sign Up</button>
      </form>
      <div className="footer-link">
        Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }}>Sign In</a>
      </div>
    </div>
  );
};

export default RegisterForm;
