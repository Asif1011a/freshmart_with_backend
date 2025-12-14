import React, { useState, useEffect } from 'react';
import AdminNav from './AdminNav';
import { adminAPI } from '../services/api';
import '../styles/AdminProducts.css';

const AdminOrders = ({ currentPage, setCurrentPage, handleLogout, user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await adminAPI.getAllOrders();
      console.log('Fetched orders:', data);
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await adminAPI.updateOrderStatus(orderId, newStatus);
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return 'confirmed';
      case 'processing': return 'warning';
      case 'pending': return 'pending';
      case 'cancelled': return 'cancelled';
      default: return 'pending';
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <AdminNav 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          handleLogout={handleLogout}
          user={user}
        />
        <div className="admin-main">
          <div className="page-content">
            <div className="page-header">
              <h1><i className="fas fa-shopping-cart"></i> Order Management</h1>
              <p>Loading orders...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <AdminNav 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        handleLogout={handleLogout}
        user={user}
      />
      <div className="admin-main">
        <div className="page-content">
          <div className="page-header">
            <h1><i className="fas fa-shopping-cart"></i> Order Management</h1>
            <p>Manage customer orders and deliveries</p>
          </div>
          <div className="container">
            <div className="orders-table-container">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', padding: '40px' }}>
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    orders.map(order => (
                      <tr key={order._id}>
                        <td>#{order.orderId || order._id}</td>
                        <td>{order.customerName || 'Guest'}</td>
                        <td>{order.items?.length || 0} items</td>
                        <td>₹{order.totalAmount || 0}</td>
                        <td>
                          <span className={`status-badge ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                        <td>
                          <div className="action-buttons">
                            <select 
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                              className="status-select"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;