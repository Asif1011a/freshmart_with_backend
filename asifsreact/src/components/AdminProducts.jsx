import React, { useState, useEffect } from 'react';
import AdminNav from './AdminNav';
import { productsAPI, adminAPI } from '../services/api';
import '../styles/AdminProducts.css';

const AdminProducts = ({ currentPage, setCurrentPage, handleLogout, user }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newCategory, setNewCategory] = useState({ name: '', icon: '', color: '#000000' });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProducts(data.map(product => ({ ...product, id: product._id || product.id })));
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchCategories = () => {
    const data = JSON.parse(localStorage.getItem('categories') || '[]');
    setCategories(data);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const productData = {
      name: formData.get('name'),
      price: parseFloat(formData.get('price')),
      oldPrice: parseFloat(formData.get('oldPrice')),
      category: formData.get('category'),
      rating: parseFloat(formData.get('rating')),
      image: formData.get('image'),
      discount: formData.get('discount'),
      inStock: formData.get('inStock') === 'on'
    };

    try {
      if (editingProduct) {
        await productsAPI.update(editingProduct._id || editingProduct.id, productData);
      } else {
        await productsAPI.create(productData);
      }
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    }
    
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id) => {
    try {
      await productsAPI.delete(id);
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleCategorySubmit = (e) => {
    e.preventDefault();
    const categories = JSON.parse(localStorage.getItem('categories') || '[]');
    const newCat = {
      _id: Date.now().toString(),
      ...newCategory,
      createdAt: new Date().toISOString()
    };
    categories.push(newCat);
    localStorage.setItem('categories', JSON.stringify(categories));
    setCategories(categories);
    setShowCategoryModal(false);
    setNewCategory({ name: '', icon: '', color: '#000000' });
  };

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
          <h1><i className="fas fa-box"></i> Product Management</h1>
          <p>Manage your store inventory</p>
        </div>
        <div className="container">
          <div className="product-actions">
            <button 
              className="btn btn-primary"
              onClick={() => {
                setEditingProduct(null);
                setShowProductModal(true);
              }}
            >
              <i className="fas fa-plus"></i> Add Product
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowCategoryModal(true)}
            >
              <i className="fas fa-tags"></i> Add Category
            </button>
          </div>

          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>
                      <img src={product.image} alt={product.name} className="product-image" />
                    </td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>
                      <span className={`status-badge ${product.inStock ? 'confirmed' : 'pending'}`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-edit"
                          onClick={() => {
                            setEditingProduct(product);
                            setShowProductModal(true);
                          }}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="btn-delete"
                          onClick={() => handleDeleteProduct(product.id)}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Product Modal */}
          {showProductModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <div className="modal-header">
                  <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                  <button className="close-modal" onClick={() => {
                    setShowProductModal(false);
                    setEditingProduct(null);
                  }}>&times;</button>
                </div>
                <form onSubmit={handleProductSubmit} className="form-grid">
                  <div className="form-group">
                    <label>Product Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      defaultValue={editingProduct?.name || ''}
                      required 
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Price (₹)</label>
                      <input 
                        type="number" 
                        name="price" 
                        defaultValue={editingProduct?.price || ''}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label>Old Price (₹)</label>
                      <input 
                        type="number" 
                        name="oldPrice" 
                        defaultValue={editingProduct?.oldPrice || ''}
                        required 
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Category</label>
                      <select name="category" defaultValue={editingProduct?.category || ''} required>
                        <option value="">Select Category</option>
                        <option value="rice">Rice</option>
                        <option value="flour">Flour</option>
                        <option value="dal">Dal</option>
                        <option value="oil">Oil</option>
                        <option value="spices">Spices</option>
                        {categories.map(category => (
                          <option key={category._id} value={category.name.toLowerCase()}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Rating</label>
                      <input 
                        type="number" 
                        name="rating" 
                        min="1" 
                        max="5" 
                        step="0.1"
                        defaultValue={editingProduct?.rating || '4.0'}
                        required 
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input 
                      type="url" 
                      name="image" 
                      defaultValue={editingProduct?.image || ''}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Discount</label>
                    <input 
                      type="text" 
                      name="discount" 
                      placeholder="e.g., 20% OFF"
                      defaultValue={editingProduct?.discount || ''}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      <input 
                        type="checkbox" 
                        name="inStock" 
                        defaultChecked={editingProduct?.inStock !== false}
                      />
                      In Stock
                    </label>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Category Modal */}
          {showCategoryModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <div className="modal-header">
                  <h2>Add New Category</h2>
                  <button className="close-modal" onClick={() => setShowCategoryModal(false)}>&times;</button>
                </div>
                <form onSubmit={handleCategorySubmit} className="form-grid">
                  <div className="form-group">
                    <label>Category Name</label>
                    <input 
                      type="text" 
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Icon (Emoji)</label>
                    <input 
                      type="text" 
                      value={newCategory.icon}
                      onChange={(e) => setNewCategory({...newCategory, icon: e.target.value})}
                      placeholder="🛒"
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input 
                      type="color" 
                      value={newCategory.color}
                      onChange={(e) => setNewCategory({...newCategory, color: e.target.value})}
                      required 
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Add Category
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;