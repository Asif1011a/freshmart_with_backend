import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { adminAPI, productsAPI } from '../services/api';
import AdminNav from './AdminNav';

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard = ({ showNotification, currentPage, setCurrentPage, handleLogout, user }) => {
  const [dashboardStats, setDashboardStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const stats = await adminAPI.getDashboardStats();
        setDashboardStats(stats);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        // Try to get real data from other APIs
        try {
          console.log('Fetching data from APIs...');
          const [productsResponse, usersResponse, ordersResponse] = await Promise.all([
            fetch('http://localhost:5000/api/products').then(r => r.json()).catch(() => []),
            adminAPI.getAllUsers().catch(() => []),
            adminAPI.getAllOrders().catch(() => [])
          ]);
          
          console.log('Products:', productsResponse.length);
          console.log('Orders:', ordersResponse);
          console.log('Orders length:', ordersResponse.length);
          
          const categoryStats = {};
          productsResponse.forEach(product => {
            categoryStats[product.category] = (categoryStats[product.category] || 0) + 1;
          });
          
          const totalRevenue = ordersResponse.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
          console.log('Total revenue calculated:', totalRevenue);
          const orderStatusStats = ordersResponse.reduce((acc, order) => {
            const status = order.status?.toLowerCase() || 'pending';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
          }, {});
          
          setDashboardStats({
            totalUsers: usersResponse.length || 0,
            totalProducts: productsResponse.length || 0,
            totalOrders: ordersResponse.length || 0,
            totalRevenue,
            categoryStats,
            orderStatusStats
          });
        } catch (fallbackError) {
          setDashboardStats({
            totalUsers: 0,
            totalProducts: 0,
            totalOrders: 0,
            totalRevenue: 0,
            categoryStats: {}
          });
        }
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  const categoryData = {
    labels: Object.keys(dashboardStats.categoryStats || {}),
    datasets: [
      {
        data: Object.values(dashboardStats.categoryStats || {}),
        backgroundColor: [
          '#4facfe',
          '#f093fb',
          '#43e97b',
          '#fa709a',
          '#ffecd2'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  };

  const orderStatusData = {
    labels: ['Confirmed', 'Processing', 'Pending', 'Cancelled'],
    datasets: [
      {
        data: [
          dashboardStats.orderStatusStats?.confirmed || 0,
          dashboardStats.orderStatusStats?.processing || 0,
          dashboardStats.orderStatusStats?.pending || 0,
          dashboardStats.orderStatusStats?.cancelled || 0
        ],
        backgroundColor: [
          '#10b981',
          '#f59e0b',
          '#3b82f6',
          '#ef4444'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true
        }
      }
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
            <h1><i className="fas fa-tachometer-alt"></i> Admin Dashboard</h1>
            <p>Loading dashboard data...</p>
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
          <h1><i className="fas fa-tachometer-alt"></i> Admin Dashboard</h1>
          <p>Manage your FreshMart store efficiently</p>
        </div>
        <div className="container">

      <div className="stats-grid">
        <div className="stat-card users">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">{dashboardStats.totalUsers || 0}</div>
            <div className="stat-label">Total Customers</div>
          </div>
        </div>
        <div className="stat-card products">
          <div className="stat-icon">
            <i className="fas fa-box"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">{dashboardStats.totalProducts || 0}</div>
            <div className="stat-label">Total Products</div>
          </div>
        </div>
        <div className="stat-card orders" onClick={() => setCurrentPage('orders')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <i className="fas fa-shopping-cart"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">{dashboardStats.totalOrders || 0}</div>
            <div className="stat-label">Total Orders</div>
          </div>
        </div>
        <div className="stat-card revenue">
          <div className="stat-icon">
            <i className="fas fa-rupee-sign"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">₹{dashboardStats.totalRevenue || 0}</div>
            <div className="stat-label">Total Revenue</div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3><i className="fas fa-chart-pie"></i> Category Distribution</h3>
          <div className="chart-container">
            <Doughnut data={categoryData} options={chartOptions} />
          </div>
        </div>
        <div className="chart-card">
          <h3><i className="fas fa-chart-donut"></i> Order Status</h3>
          <div className="chart-container">
            <Doughnut data={orderStatusData} options={chartOptions} />
          </div>
        </div>
      </div>

      {dashboardStats.totalUsers > 0 && (
        <div className="recent-activity">
          <div className="activity-card">
            <h3><i className="fas fa-clock"></i> System Status</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon success">
                  <i className="fas fa-database"></i>
                </div>
                <div className="activity-content">
                  <p>Database connected successfully</p>
                  <span>System operational</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon info">
                  <i className="fas fa-users"></i>
                </div>
                <div className="activity-content">
                  <p>{dashboardStats.totalUsers} customers registered</p>
                  <span>Active user base</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon success">
                  <i className="fas fa-box"></i>
                </div>
                <div className="activity-content">
                  <p>{dashboardStats.totalProducts} products available</p>
                  <span>Inventory status</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;