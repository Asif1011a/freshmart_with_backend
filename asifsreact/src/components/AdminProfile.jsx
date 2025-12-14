import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import AdminNav from './AdminNav';

const AdminProfile = ({ showNotification, user, currentPage, setCurrentPage, handleLogout }) => {
  const [adminUsers, setAdminUsers] = useState([]);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    try {
      const adminsList = await adminAPI.getAllAdmins();
      setAdminUsers(adminsList);
    } catch (error) {
      console.error('Error loading admins:', error);
      setAdminUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password) {
      showNotification('Please fill in all fields');
      return;
    }
    
    if (newAdmin.password.length < 6) {
      showNotification('Password must be at least 6 characters');
      return;
    }
    
    try {
      const result = await adminAPI.createAdmin(newAdmin);
      showNotification('Admin created successfully!');
      setShowAdminModal(false);
      setNewAdmin({ name: '', email: '', password: '' });
      // Reload admin list to show new admin
      loadAdmins();
    } catch (error) {
      showNotification('Error creating admin: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <AdminNav 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          handleLogout={handleLogout} 
          user={user} 
        />
        <div className="page-content">
          <div className="page-header">
            <h1><i className="fas fa-user-shield"></i> Admin Profile</h1>
            <p>Loading admin data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminNav 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        handleLogout={handleLogout} 
        user={user} 
      />
      
      <div className="page-content">
        <div className="page-header">
          <h1><i className="fas fa-user-shield"></i> Admin Profile</h1>
          <p>Manage admin accounts and settings</p>
        </div>

        <div className="container">
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <i className="fas fa-user-shield"></i>
              </div>
              <div className="profile-info">
                <h2>{user?.name || 'Admin User'}</h2>
                <p className="profile-email">{user?.email || 'admin@freshmart.com'}</p>
                <span className="profile-role">Administrator</span>
              </div>
            </div>
            
            <div className="profile-details">
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-user"></i> Full Name
                </div>
                <div className="detail-value">{user?.name || 'Admin User'}</div>
              </div>
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-envelope"></i> Email Address
                </div>
                <div className="detail-value">{user?.email || 'admin@freshmart.com'}</div>
              </div>
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-shield-alt"></i> Account Type
                </div>
                <div className="detail-value">Administrator</div>
              </div>
              <div className="detail-row">
                <div className="detail-label">
                  <i className="fas fa-calendar"></i> Member Since
                </div>
                <div className="detail-value">January 2024</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <div className="section-header">
            <h2><i className="fas fa-users-cog"></i> Admin Management</h2>
            <p>Create and manage administrator accounts</p>
          </div>

          <div className="product-actions">
            <button 
              className="btn btn-primary"
              onClick={() => setShowAdminModal(true)}
            >
              <i className="fas fa-user-plus"></i> Create New Admin
            </button>
          </div>

          <div className="users-grid">
            {adminUsers.map(admin => (
              <div key={admin._id} className="user-card">
                <div className="user-header">
                  <div className="user-avatar">
                    <i className="fas fa-user-shield"></i>
                  </div>
                  <div className="user-info">
                    <h4>{admin.name}</h4>
                    <p>{admin.email}</p>
                    <span className="join-date">
                      Admin since: {admin.createdAt ? new Date(admin.createdAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Admin Modal */}
      {showAdminModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Create New Admin</h2>
              <button className="close-modal" onClick={() => setShowAdminModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleAdminSubmit} className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({...newAdmin, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})}
                  required 
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Create Admin
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfile;