package main

import (
	"log"

	"github.com/halowahyudi/rest-api-structure-golang/internal/config"
	"github.com/halowahyudi/rest-api-structure-golang/internal/routes"

	"github.com/gin-gonic/gin"
)

func main() {
	// Load configuration
	cfg, err := config.LoadConfig("config/config.yaml")
	if err != nil {
		log.Fatalf("Could not load config: %v", err)
	}

	// Set up Gin router
	r := gin.Default()
	
	// Add CORS middleware
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})
	
	routes.SetupRoutes(r)

	// Start the server
	if err := r.Run(":" + cfg.Server.Port); err != nil {
		log.Fatalf("Could not start server: %v", err)
	}
}
