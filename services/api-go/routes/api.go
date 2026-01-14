package routes

import (
	"api-go/handlers"

	"github.com/go-chi/chi/v5"
)

// RegisterAPIRoutes registers all API routes
func RegisterAPIRoutes(r chi.Router) {
	r.Get("/health", handlers.HealthHandler)
	r.Get("/about", handlers.AboutHandler)
	r.Post("/contact", handlers.ContactHandler)
}
