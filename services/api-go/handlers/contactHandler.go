package handlers

import (
	"encoding/json"
	"net/http"

	"api-go/errors"
	"api-go/models"
	"api-go/services"
)

// ContactHandler handles POST /contact requests
func ContactHandler(w http.ResponseWriter, r *http.Request) {
	var body models.ContactRequestBody
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		errors.BadRequest(w, "Invalid request body")
		return
	}

	// Validate email (basic validation)
	if body.Email == "" {
		errors.BadRequest(w, "Email is required")
		return
	}

	if body.Message == "" {
		errors.BadRequest(w, "Message is required")
		return
	}

	response := services.CreateContact(body)
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(response); err != nil {
		errors.InternalServerError(w, "Failed to encode response")
		return
	}
}
