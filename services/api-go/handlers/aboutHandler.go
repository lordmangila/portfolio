package handlers

import (
	"encoding/json"
	"net/http"

	"api-go/errors"
	"api-go/services"
)

// AboutHandler handles GET /about requests
func AboutHandler(w http.ResponseWriter, r *http.Request) {
	response := services.GetAbout()
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(response); err != nil {
		errors.InternalServerError(w, "Failed to encode response")
		return
	}
}
