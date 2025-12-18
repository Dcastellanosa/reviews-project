# Product Review Application - React Frontend

## Features Implemented

✅ **All Required Features:**

1. **Display Products List** - Fetches and displays products from the backend API
2. **Show Reviews** - Displays all existing reviews for each product with ratings
3. **Review Form** - Complete form to submit new reviews with validation
4. **Context API State Management** - ProductContext manages all product and review state
5. **Form Validation** - Client-side validation with error messages
6. **Loading States** - Shows loading indicators during API calls
7. **Unit Tests** - 6 comprehensive tests for the ReviewForm component

## Project Structure

```
src/
├── components/
│   ├── products.jsx       # Main products list component
│   ├── ReviewForm.jsx     # Review submission form
│   └── index.js          # Component exports
├── context/
│   └── ProductContext.jsx # Global state management with Context API
├── services/
│   └── products.js        # API service functions
├── test/
│   ├── setup.js          # Test configuration
│   └── ReviewForm.test.jsx # Component tests
├── App.jsx               # Main app with ProductProvider
└── App.css              # Complete styling
```

## Running the Application

### Start Development Server
```bash
npm run dev
```

### Run Tests
```bash
npm test              # Watch mode
npm run test:run      # Run once
```

### Build for Production
```bash
npm run build
```

## API Configuration

The app connects to the Go backend at `http://localhost:8080`

**Endpoints:**
- `GET /products` - Fetch all products with reviews
- `POST /products/:id/reviews` - Submit a new review

## Features Overview

### 1. Product Display
- Grid layout showing all products
- Each product card displays name and review count
- Hover effects for better UX

### 2. Reviews Display
- Shows all reviews for each product
- Star rating visualization (⭐⭐⭐⭐⭐)
- Reviewer name and comment
- "No reviews" message when empty

### 3. Review Form
- Name input field (required)
- Rating dropdown (1-5 stars)
- Comment textarea (required)
- Real-time validation
- Error messages for invalid inputs
- Submit and Cancel buttons
- Disabled state during submission

### 4. State Management
- ProductContext using React Context API
- Centralized product and review state
- Loading and error state management
- Automatic data refresh after adding reviews

### 5. Validation
- Required field validation (name, comment)
- Rating must be between 1-5
- Empty string validation
- API error handling and display

### 6. Tests (6 passing)
- ✅ Renders form with all fields
- ✅ Validates required fields on submit
- ✅ Submits valid review successfully
- ✅ Displays error when rating is out of range
- ✅ Calls onCancel when cancel button is clicked
- ✅ Disables form inputs while submitting

## Technologies Used

- **React 19** - UI framework
- **Context API** - State management
- **Axios** - HTTP client
- **Vite** - Build tool
- **Vitest** - Testing framework
- **Testing Library** - Component testing utilities
