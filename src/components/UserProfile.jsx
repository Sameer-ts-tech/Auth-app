const UserProfile = ({ user, onLogout }) => {
  if (!user) return null;
  const initial = user.username ? user.username.charAt(0).toUpperCase() : '?';

  return (
    <div className="card">
      <div className="profile-section">
        <div className="avatar">{initial}</div>
        <h1>Profile Details</h1>
        <p className="subtitle">Manage your account information</p>
        
        <div className="user-info">
          <div className="info-item">
            <div className="info-label">Username</div>
            <div className="info-value">{user.username}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Email Address</div>
            <div className="info-value">{user.email}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Account Role</div>
            <div className="info-value">{user.role}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Member Since</div>
            <div className="info-value">{new Date(user.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="btn" 
          style={{ 
            background: 'rgba(239, 68, 68, 0.1)', 
            color: 'var(--error)', 
            border: '1px solid rgba(239, 68, 68, 0.2)' 
          }}
        >
          Logout Session
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
