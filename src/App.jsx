import { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import UserProfile from './components/UserProfile';
import { getCurrentUser, loginUser, registerUser, logoutUser } from './api';
import { showToast } from './utils';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('loading');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const userData = await getCurrentUser();
      if (userData) {
        setUser(userData);
        setView('profile');
      } else {
        setView('login');
      }
    } catch (error) {
      setView('login');
    }
  };

  const handleLogin = async (credentials) => {
    setLoading(true);
    try {
      const userData = await loginUser(credentials);
      setUser(userData);
      setView('profile');
      showToast('Welcome back, ' + userData.username);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (userData) => {
    setLoading(true);
    try {
      await registerUser(userData);
      showToast('Registration successful! Please login.');
      setView('login');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logoutUser();
      setUser(null);
      setView('login');
      showToast('Logged out successfully');
    } catch (error) {
      showToast('Logout failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (view === 'loading') {
    return (
      <div className="card" style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div id="main-content">
      {loading && (
        <div className="loading-overlay" id="loading-overlay">
          <div className="spinner"></div>
        </div>
      )}
      
      {view === 'login' && (
        <LoginForm 
          onLogin={handleLogin} 
          onNavigateToRegister={() => setView('register')} 
        />
      )}
      
      {view === 'register' && (
        <RegisterForm 
          onRegister={handleRegister} 
          onNavigateToLogin={() => setView('login')} 
        />
      )}
      
      {view === 'profile' && (
        <UserProfile 
          user={user} 
          onLogout={handleLogout} 
        />
      )}
    </div>
  );
}

export default App;
