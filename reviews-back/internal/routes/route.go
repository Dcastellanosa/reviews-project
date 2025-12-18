package routes

import (
	"github.com/halowahyudi/rest-api-structure-golang/internal/handlers"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	r.GET("/products", handlers.GetProducts)
	r.POST("/products/:id/reviews", handlers.AddReview)
}
