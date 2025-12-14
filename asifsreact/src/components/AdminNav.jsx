import React from 'react';

const AdminNav = ({ currentPage, setCurrentPage, handleLogout, user }) => {
  return (
    <>
      <div className="admin-header">
        <div className="admin-brand">
          <i className="fas fa-leaf"></i>
          <span>FreshMart Admin</span>
        </div>
        <div className="admin-user">
          <i className="fas fa-user-shield"></i>
          <span>{user?.name || 'Administrator'}</span>
        </div>
      </div>
      
      <div className="admin-nav">
        <button 
          className={`admin-nav-item ${currentPage === 'admin-dashboard' ? 'active' : ''}`} 
          onClick={() => setCurrentPage('admin-dashboard')}
        >
          <i className="fas fa-tachometer-alt"></i>
          <span>Dashboard</span>
        </button>
        <button 
          className={`admin-nav-item ${currentPage === 'admin-products' ? 'active' : ''}`} 
          onClick={() => setCurrentPage('admin-products')}
        >
          <i className="fas fa-box"></i>
          <span>Products</span>
        </button>
        <button 
          className={`admin-nav-item ${currentPage === 'admin-orders' ? 'active' : ''}`} 
          onClick={() => setCurrentPage('admin-orders')}
        >
          <i className="fas fa-shopping-cart"></i>
          <span>Orders</span>
        </button>
        <button 
          className={`admin-nav-item ${currentPage === 'admin-customers' ? 'active' : ''}`} 
          onClick={() => setCurrentPage('admin-customers')}
        >
          <i className="fas fa-users"></i>
          <span>Customers</span>
        </button>
        <button 
          className={`admin-nav-item ${currentPage === 'admin-profile' ? 'active' : ''}`} 
          onClick={() => setCurrentPage('admin-profile')}
        >
          <i className="fas fa-user-shield"></i>
          <span>Profile</span>
        </button>
        <button className="admin-nav-item logout" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </div>
    </>
  );
};

export default AdminNav;