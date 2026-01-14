package services

import "api-go/models"

// GetAbout returns the about information
func GetAbout() models.AboutResponse {
	return models.AboutResponse{
		Name:    "Your Name",
		Backend: "Go (chi)",
	}
}
