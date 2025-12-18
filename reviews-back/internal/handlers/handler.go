package handlers

import (
	"net/http"
	"strconv"
	"sync"
	"github.com/gin-gonic/gin"
)

// Review represents a product review
type Review struct {
	Reviewer string `json:"reviewer" binding:"required"`
	Rating   int    `json:"rating" binding:"required,min=1,max=5"`
	Comment  string `json:"comment" binding:"required"`
}

// Product represents a product with reviews
type Product struct {
	ID      int      `json:"id"`
	Name    string   `json:"name"`
	Reviews []Review `json:"reviews"`
}

// In-memory storage
var (
	products = []Product{
		{ID: 1, Name: "Laptop", Reviews: []Review{}},
		{ID: 2, Name: "Smartphone", Reviews: []Review{}},
		{ID: 3, Name: "Headphones", Reviews: []Review{}},
	}
	mu sync.Mutex
)

// GetProducts handles GET /products
func GetProducts(c *gin.Context) {
	mu.Lock()
	defer mu.Unlock()
	
	c.JSON(http.StatusOK, products)
}

// AddReview handles POST /products/:id/reviews
func AddReview(c *gin.Context) {
	// Get product ID from URL
	idParam := c.Param("id")
	productID, err := strconv.Atoi(idParam)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid product ID"})
		return
	}

	// Parse and validate review
	var review Review
	if err := c.ShouldBindJSON(&review); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Additional validation
	if review.Reviewer == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Reviewer cannot be empty"})
		return
	}
	if review.Comment == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Comment cannot be empty"})
		return
	}
	if review.Rating < 1 || review.Rating > 5 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Rating must be between 1 and 5"})
		return
	}

	// Find product and add review
	mu.Lock()
	defer mu.Unlock()
	
	for i := range products {
		if products[i].ID == productID {
			products[i].Reviews = append(products[i].Reviews, review)
			c.JSON(http.StatusCreated, gin.H{
				"message": "Review added successfully",
				"product": products[i],
			})
			return
		}
	}

	c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
}
