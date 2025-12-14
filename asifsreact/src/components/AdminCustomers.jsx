import React, { useState, useEffect } from 'react';
import { adminAPI, ordersAPI } from '../services/api';
import AdminNav from './AdminNav';

const AdminCustomers = ({ showNotification, currentPage, setCurrentPage, handleLogout, user }) => {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('customers');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [customersList, ordersList] = await Promise.all([
        adminAPI.getAllUsers(),
        adminAPI.getAllOrders()
      ]);
      setCustomers(customersList);
      setOrders(ordersList);
    } catch (error) {
      console.error('Error loading data:', error);
      setCustomers([]);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminAPI.deleteUser(id);
        showNotification('User deleted successfully!');
        // Reload data to reflect changes
        loadData();
      } catch (error) {
        showNotification('Error deleting user: ' + error.message);
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      showNotification('Order status updated successfully!');
      // Reload data to reflect changes
      loadData();
    } catch (error) {
      showNotification('Error updating order status: ' + error.message);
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
            <h1><i className="fas fa-users"></i> Customer Management</h1>
            <p>Loading customers...</p>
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
          <h1><i className="fas fa-users"></i> Customer & Order Management</h1>
          <p>Manage your customers and orders</p>
        </div>
        <div className="container">
          <div className="admin-tabs">
            <button 
              className={`admin-tab ${activeTab === 'customers' ? 'active' : ''}`}
              onClick={() => setActiveTab('customers')}
            >
              <i className="fas fa-users"></i> Customers
            </button>
            <button 
              className={`admin-tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <i className="fas fa-shopping-bag"></i> Orders
            </button>
          </div>

          {activeTab === 'customers' && (
            <>
              <div className="customers-stats">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">{customers.length}</div>
                    <div className="stat-label">Total Customers</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-user-plus"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">{customers.filter(c => new Date(c.createdAt) > new Date(Date.now() - 30*24*60*60*1000)).length}</div>
                    <div className="stat-label">New This Month</div>
                  </div>
                </div>
              </div>

              <div className="users-grid">
                {customers.map(customer => (
                  <div key={customer._id} className="user-card">
                    <div className="user-header">
                      <div className="user-avatar">
                        <i className="fas fa-user"></i>
                      </div>
                      <div className="user-info">
                        <h4>{customer.name}</h4>
                        <p>{customer.email}</p>
                        <span className="join-date">
                          Joined: {customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="btn btn-sm btn-secondary"
                        onClick={() => showNotification('Feature coming soon!')}
                      >
                        <i className="fas fa-eye"></i> View Details
                      </button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDeleteUser(customer._id)}
                      >
                        <i className="fas fa-trash"></i> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {customers.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <h3>No customers found</h3>
                  <p>Customers will appear here once they register</p>
                </div>
              )}
            </>
          )}

          {activeTab === 'orders' && (
            <>
              <div className="orders-stats">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-shopping-bag"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">{orders.length}</div>
                    <div className="stat-label">Total Orders</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-rupee-sign"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">₹{orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0)}</div>
                    <div className="stat-label">Total Revenue</div>
                  </div>
                </div>
              </div>

              <div className="orders-table-container">
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order._id}>
                        <td>#{order.orderId}</td>
                        <td>{order.user?.name || 'N/A'}</td>
                        <td>₹{order.totalAmount}</td>
                        <td>
                          <span className={`status-badge ${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td>
                          <select 
                            value={order.status} 
                            onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                            className="status-select"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {orders.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">
                    <i className="fas fa-shopping-bag"></i>
                  </div>
                  <h3>No orders found</h3>
                  <p>Orders will appear here once customers place them</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;