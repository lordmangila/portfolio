package routes

import "github.com/go-chi/chi/v5"

// RegisterAllRoutes registers all application routes
func RegisterAllRoutes(r chi.Router) {
	RegisterAPIRoutes(r)
}
