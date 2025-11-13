import React, { useState } from "react";
import "../styles/Settings.css";

const Settings = () => {
  // State for user profile
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    phone: "+1 (555) 123-4567",
    profileImage: null,
    previewImage: "/api/placeholder/80/80"
  });

  // State for password change
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // State for theme toggle
  const [darkMode, setDarkMode] = useState(false);

  // State for 2FA
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showTwoFactorSetup, setShowTwoFactorSetup] = useState(false);

  // Handle profile image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({
        ...profile,
        profileImage: file,
        previewImage: URL.createObjectURL(file)
      });
    }
  };

  // Handle profile data change
  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // Handle password data change
  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // In a real application, you would apply the theme to the body or a wrapper element
    document.body.classList.toggle('dark-theme');
  };

  // Handle profile form submission
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the updated profile to an API
    alert("Profile updated successfully!");
  };

  // Handle password form submission
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords don't match!");
      return;
    }
    // Here you would typically send the password update to an API
    alert("Password changed successfully!");
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  // Handle 2FA toggle
  const toggleTwoFactor = () => {
    if (!twoFactorEnabled) {
      setShowTwoFactorSetup(true);
    } else {
      setTwoFactorEnabled(false);
      setShowTwoFactorSetup(false);
      alert("Two-factor authentication disabled");
    }
  };

  // Handle 2FA setup
  const setupTwoFactor = (e) => {
    e.preventDefault();
    setTwoFactorEnabled(true);
    setShowTwoFactorSetup(false);
    alert("Two-factor authentication enabled successfully!");
  };

  return (
    <div className="settings-container">
      <h2 className="page-title">Settings</h2>

      <div className="settings-grid">
        {/* Theme Toggle Section */}
        <div className="settings-card">
          <h3 className="settings-section-title">Appearance</h3>
          <div className="theme-toggle-container">
            <span className="theme-label">Dark Mode</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={darkMode} 
                onChange={toggleDarkMode}
              />
              <span className="slider round"></span>
            </label>
          </div>
        </div>

        {/* Profile Section */}
        <div className="settings-card">
          <h3 className="settings-section-title">Profile</h3>
          <form onSubmit={handleProfileSubmit} className="profile-form">
            <div className="profile-image-container">
              <img 
                src={profile.previewImage} 
                alt="Profile" 
                className="profile-image" 
              />
              <label className="image-upload-button">
                Change Photo
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
                className="form-input"
              />
            </div>

            <button type="submit" className="submit-button">
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* Password Change Section */}
        <div className="settings-card">
          <h3 className="settings-section-title">Change Password</h3>
          <form onSubmit={handlePasswordSubmit} className="password-form">
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="form-input"
              />
            </div>

            <button type="submit" className="submit-button">
              Update Password
            </button>
          </form>
        </div>

        {/* Two-Factor Authentication Section */}
        <div className="settings-card">
          <h3 className="settings-section-title">Two-Factor Authentication</h3>
          <div className="two-factor-container">
            <div className="two-factor-toggle">
              <span className="two-factor-label">
                {twoFactorEnabled ? '2FA is enabled' : '2FA is disabled'}
              </span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={twoFactorEnabled} 
                  onChange={toggleTwoFactor}
                />
                <span className="slider round"></span>
              </label>
            </div>

            {showTwoFactorSetup && (
              <div className="two-factor-setup">
                <div className="qr-code-container">
                  <img 
                    src="/api/placeholder/180/180" 
                    alt="2FA QR Code" 
                    className="qr-code" 
                  />
                </div>
                <p className="setup-instructions">
                  Scan this QR code with your authenticator app (like Google Authenticator, Authy, or Microsoft Authenticator).
                </p>
                <form onSubmit={setupTwoFactor}>
                  <div className="form-group">
                    <label className="form-label">Verification Code</label>
                    <input
                      type="text"
                      placeholder="Enter the 6-digit code"
                      className="form-input"
                      maxLength="6"
                    />
                  </div>
                  <button type="submit" className="submit-button">
                    Verify and Enable
                  </button>
                </form>
              </div>
            )}

            {twoFactorEnabled && !showTwoFactorSetup && (
              <p className="two-factor-info">
                Two-factor authentication adds an extra layer of security to your account. When enabled, you'll need to provide a verification code from your authenticator app in addition to your password when signing in.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;