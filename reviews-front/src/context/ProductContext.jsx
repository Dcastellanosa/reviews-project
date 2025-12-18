import React, { createContext, useState, useContext, useEffect } from 'react';
import { getProducts, postReview } from '../services/products';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const addReview = async (productId, review) => {
    setLoading(true);
    setError(null);
    try {
      await postReview(productId, review);
      await fetchProducts(); // Refresh products after adding review
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to add review';
      setError(errorMessage);
      console.error('Error adding review:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    products,
    loading,
    error,
    fetchProducts,
    addReview,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};
