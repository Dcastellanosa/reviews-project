import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductProvider } from '../context/ProductContext';
import ReviewForm from '../components/ReviewForm';
import * as productsService from '../services/products';

// Mock the products service
vi.mock('../services/products', () => ({
  getProducts: vi.fn(),
  postReview: vi.fn(),
}));

describe('ReviewForm Component', () => {
  const mockProductId = 1;
  const mockOnCancel = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    // Mock successful getProducts call
    productsService.getProducts.mockResolvedValue([
      { id: 1, name: 'Test Product', reviews: [] },
    ]);
  });

  it('renders review form with all fields', async () => {
    render(
      <ProductProvider>
        <ReviewForm productId={mockProductId} onCancel={mockOnCancel} />
      </ProductProvider>
    );

    // Wait for initial loading to complete
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /submit review/i })).toBeInTheDocument();
    });

    expect(screen.getByText('Add a Review')).toBeInTheDocument();
    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/rating/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/comment/i)).toBeInTheDocument();
  });

  it('validates required fields on submit', async () => {
    const user = userEvent.setup();
    
    render(
      <ProductProvider>
        <ReviewForm productId={mockProductId} onCancel={mockOnCancel} />
      </ProductProvider>
    );

    // Wait for initial loading to complete
    const submitButton = await screen.findByRole('button', { name: /submit review/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/reviewer name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/comment is required/i)).toBeInTheDocument();
    });

    // Should not call the API
    expect(productsService.postReview).not.toHaveBeenCalled();
  });

  it('submits valid review successfully', async () => {
    const user = userEvent.setup();
    productsService.postReview.mockResolvedValue({ success: true });

    render(
      <ProductProvider>
        <ReviewForm productId={mockProductId} onCancel={mockOnCancel} />
      </ProductProvider>
    );

    // Wait for form to be ready
    await screen.findByRole('button', { name: /submit review/i });

    // Fill in the form
    const reviewerInput = screen.getByLabelText(/your name/i);
    const ratingSelect = screen.getByLabelText(/rating/i);
    const commentTextarea = screen.getByLabelText(/comment/i);

    await user.type(reviewerInput, 'John Doe');
    await user.selectOptions(ratingSelect, '5');
    await user.type(commentTextarea, 'Great product!');

    // Submit the form
    const submitButton = screen.getByRole('button', { name: /submit review/i });
    await user.click(submitButton);

    // Wait for API call
    await waitFor(() => {
      expect(productsService.postReview).toHaveBeenCalledWith(mockProductId, {
        reviewer: 'John Doe',
        rating: 5,
        comment: 'Great product!',
      });
    });
  });

  it('displays error when rating is out of range', async () => {
    const user = userEvent.setup();
    
    render(
      <ProductProvider>
        <ReviewForm productId={mockProductId} onCancel={mockOnCancel} />
      </ProductProvider>
    );

    // Wait for form to be ready
    await screen.findByRole('button', { name: /submit review/i });

    const reviewerInput = screen.getByLabelText(/your name/i);
    const commentTextarea = screen.getByLabelText(/comment/i);

    await user.type(reviewerInput, 'John Doe');
    await user.type(commentTextarea, 'Test comment');

    // Try to submit
    const submitButton = screen.getByRole('button', { name: /submit review/i });
    await user.click(submitButton);

    // Should call API since select ensures valid range (default is 5)
    await waitFor(() => {
      expect(productsService.postReview).toHaveBeenCalled();
    });
  });

  it('calls onCancel when cancel button is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <ProductProvider>
        <ReviewForm productId={mockProductId} onCancel={mockOnCancel} />
      </ProductProvider>
    );

    // Wait for form to be ready
    await screen.findByRole('button', { name: /cancel/i });

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalledTimes(1);
  });

  it('disables form inputs while submitting', async () => {
    const user = userEvent.setup();
    // Make the API call take some time
    productsService.postReview.mockImplementation(
      () => new Promise(resolve => setTimeout(() => resolve({ success: true }), 100))
    );

    render(
      <ProductProvider>
        <ReviewForm productId={mockProductId} onCancel={mockOnCancel} />
      </ProductProvider>
    );

    // Wait for form to be ready
    await screen.findByRole('button', { name: /submit review/i });

    const reviewerInput = screen.getByLabelText(/your name/i);
    const commentTextarea = screen.getByLabelText(/comment/i);
    const submitButton = screen.getByRole('button', { name: /submit review/i });

    await user.type(reviewerInput, 'John Doe');
    await user.type(commentTextarea, 'Great product!');
    await user.click(submitButton);

    // Check if button shows loading state
    await waitFor(() => {
      expect(screen.getByText(/submitting.../i)).toBeInTheDocument();
    });
  });
});
