import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ReviewForm from './ReviewForm';

const Products = () => {
  const { products, loading, error } = useProducts();
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleAddReviewClick = (productId) => {
    setSelectedProductId(productId);
  };

  const handleCancelReview = () => {
    setSelectedProductId(null);
  };

  if (loading && products.length === 0) {
    return <div className="loading">Loading products...</div>;
  }

  if (error && products.length === 0) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="products-container">
      <h1>Product Reviews</h1>
      
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="products-list">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <h2>{product.name}</h2>
              
              <div className="reviews-section">
                <h3>Reviews ({product.reviews?.length || 0})</h3>
                
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="reviews-list">
                    {product.reviews.map((review, index) => (
                      <div key={index} className="review-item">
                        <div className="review-header">
                          <strong>{review.reviewer}</strong>
                          <span className="rating">
                            {'⭐'.repeat(review.rating)}
                          </span>
                        </div>
                        <p className="review-comment">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-reviews">No reviews yet. Be the first to review!</p>
                )}
              </div>

              {selectedProductId === product.id ? (
                <ReviewForm
                  productId={product.id}
                  onCancel={handleCancelReview}
                />
              ) : (
                <button
                  className="add-review-btn"
                  onClick={() => handleAddReviewClick(product.id)}
                  disabled={loading}
                >
                  Add Review
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { Products };