import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';

const ReviewForm = ({ productId, onCancel }) => {
  const { addReview, loading } = useProducts();
  const [formData, setFormData] = useState({
    reviewer: '',
    rating: 5,
    comment: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const validateForm = () => {
    const newErrors = {};

    if (!formData.reviewer.trim()) {
      newErrors.reviewer = 'Reviewer name is required';
    }

    if (!formData.comment.trim()) {
      newErrors.comment = 'Comment is required';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    const result = await addReview(productId, {
      reviewer: formData.reviewer.trim(),
      rating: parseInt(formData.rating),
      comment: formData.comment.trim(),
    });

    if (result.success) {
      setFormData({ reviewer: '', rating: 5, comment: '' });
      if (onCancel) onCancel();
    } else {
      setSubmitError(result.error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Add a Review</h3>
      
      {submitError && <div className="error-message">{submitError}</div>}

      <div className="form-group">
        <label htmlFor="reviewer">Your Name:</label>
        <input
          type="text"
          id="reviewer"
          name="reviewer"
          value={formData.reviewer}
          onChange={handleChange}
          placeholder="Enter your name"
          disabled={loading}
        />
        {errors.reviewer && <span className="field-error">{errors.reviewer}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="rating">Rating:</label>
        <select
          id="rating"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          disabled={loading}
        >
          <option value="1">1 - Poor</option>
          <option value="2">2 - Fair</option>
          <option value="3">3 - Good</option>
          <option value="4">4 - Very Good</option>
          <option value="5">5 - Excellent</option>
        </select>
        {errors.rating && <span className="field-error">{errors.rating}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="comment">Comment:</label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Write your review..."
          rows="4"
          disabled={loading}
        />
        {errors.comment && <span className="field-error">{errors.comment}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Review'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ReviewForm;
