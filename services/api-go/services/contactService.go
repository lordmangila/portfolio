package services

import "api-go/models"

// CreateContact processes a contact request and returns a response
func CreateContact(data models.ContactRequestBody) models.ContactResponse {
	return models.ContactResponse{
		Success: true,
		Email:   data.Email,
		Message: data.Message,
		Service: "go",
	}
}
